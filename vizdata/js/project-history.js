/* History belongs to the open document, separate from the JSON file format.
 * The CSV editor and parser always replace the data array on commit. Keep its
 * reference and the original string outside the mutable settings snapshot. */
function projectSnapshot(project, lang, template){
  const { csvValues, csvRawText, ...settings } = project;
  return { settings: JSON.stringify(settings), csvValues, csvRawText, lang, template };
}

function snapshotState(snapshot){
  const { settings, csvValues, csvRawText } = snapshot;
  return { ...JSON.parse(settings), csvValues, csvRawText };
}

function sameProject(a, b){
  return a.settings === b.settings && a.lang === b.lang && a.csvRawText === b.csvRawText
    && (a.csvValues === b.csvValues || !!a.csvRawText);
}

function createProjectHistory(initial, maxSteps = 50){
  const memoryBudget = 64 * 1024 * 1024;
  const bytesPerCell = 16, bytesPerCodeUnit = 2;
  const mergeInterval = 700;
  const entries = [initial];
  let index = 0, group = null, lastInput = 0;

  // Keep the most recent change undoable even for a large imported project.
  // Bound distinct table versions separately from the number of style edits.
  function trim(){
    let bytes = 0, first = index;
    for (let i = index; i >= 0 && index - i <= maxSteps; i--) {
      const { settings, csvRawText, csvValues } = entries[i];
      bytes += bytesPerCodeUnit * settings.length;
      if (csvValues && csvValues !== entries[i + 1]?.csvValues) {
        const cells = csvValues.length * Object.keys(csvValues[0] || {}).length;
        bytes += bytesPerCodeUnit * (csvRawText?.length || 0) + bytesPerCell * cells;
      }
      if (i < index - 1 && bytes > memoryBudget) break;
      first = i;
    }
    if (first) {
      entries.splice(0, first);
      index -= first;
    }
  }

  return {
    get canUndo(){ return index > 0; },
    get canRedo(){ return index + 1 < entries.length; },
    reset(snapshot){
      entries.length = 1;
      entries[0] = snapshot;
      index = 0;
      group = null;
    },
    finish(){ group = null; },
    record(next, control = null, now = Date.now()){
      if (sameProject(entries[index], next)) return;
      const merge = control && control === group && now - lastInput < mergeInterval;
      entries.length = index + 1;
      if (merge) {
        entries.pop();
        index--;
      }
      group = control;
      lastInput = now;
      if (!sameProject(entries[index], next)) {
        entries.push(next);
        index++;
        trim();
      } else group = null;
    },
    undo(){
      group = null;
      if (this.canUndo) return entries[--index];
    },
    redo(){
      group = null;
      if (this.canRedo) return entries[++index];
    }
  };
}

function bindProjectHistory(){
  const undo = $("#projectUndo"), redo = $("#projectRedo");
  const template = $("#templateSelect");
  const read = () => projectSnapshot(state, i18nLang(), template.value);
  const history = createProjectHistory(read());
  function updateButtons(){
    undo.disabled = !history.canUndo;
    redo.disabled = !history.canRedo;
  }
  function record(control){
    history.record(read(), control);
    updateButtons();
  }
  function restore(snapshot){
    if (!snapshot) return;
    applyProjectLanguage(snapshot.lang);
    state = snapshotState(snapshot);
    template.value = snapshot.template;
    syncProjectControls({ fromHistory: true });
    updateButtons();
    render();
  }

  // Listen after the field handlers, including dynamically rebuilt panels.
  // Ignore UI-only events, saving, export and edits inside modal drafts.
  for (const root of document.querySelectorAll(".side, #langSwitch")) {
    root.addEventListener("input", event => {
      const el = event.target;
      if (el.matches("textarea, input:is([type=text], [type=number], [type=color], [type=range])")) record(el);
    });
    root.addEventListener("change", event => {
      const el = event.target;
      if (el.matches("input[type=file], #svgSimplify, #svgEmbedFonts, #rightPanelJump, #templateSelect")) return;
      record(el);
      history.finish();
    });
    root.addEventListener("focusout", () => history.finish());
    root.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button || button.closest("#roleSwitcher") ||
          button.matches(".panel-group-head, .panel-section-head, #saveJson, #tplSave, #tplReset")) return;
      record();
    });
  }
  undo.addEventListener("click", () => restore(history.undo()));
  redo.addEventListener("click", () => restore(history.redo()));
  document.addEventListener("keydown", event => {
    if (event.defaultPrevented || event.isComposing || event.altKey || !(event.ctrlKey || event.metaKey)) return;
    if (document.querySelector("dialog[open]") || event.target.isContentEditable ||
      event.target.matches?.("textarea, input[type=text], input[type=number]")) return;
    const ctrlY = event.code === "KeyY" && event.ctrlKey && !event.shiftKey;
    if (event.code !== "KeyZ" && !ctrlY) return;
    event.preventDefault();
    restore(ctrlY || event.shiftKey ? history.redo() : history.undo());
  });
  updateButtons();
  return {
    record,
    reset(){ history.reset(read()); updateButtons(); }
  };
}
