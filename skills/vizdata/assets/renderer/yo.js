/* Восстановление «ё» только по словарю. Содержимое полей не покидает редактор. */
const VizYo = (() => {
  const plain = word => word.toLowerCase().replaceAll("ё", "е");
  let stems;
  function index(){
    // Храним основы, а окончания перебираем только у подходящих слов.
    const result = new Map();
    for (const [kind, source] of Object.entries(VizYoDictionary)) {
      for (const row of source.split("\n")) {
        const pos = row.indexOf("(");
        const stem = (pos < 0 ? row : row.slice(0, pos)).replace(/^_/, "");
        const key = plain(stem);
        if (!result.has(key)) result.set(key, []);
        result.get(key).push({
          stem, endings:pos < 0 ? "" : row.slice(pos + 1, -1),
          lowerOnly:row.startsWith("_"), upperOnly:/^[А-ЯЁ]/.test(stem), review:kind === "review"
        });
      }
    }
    return result;
  }

  function lookup(word){
    const key = plain(word), capital = /^[А-ЯЁ]/.test(word);
    let found;
    for (let i = key.length; i > 0; i--) {
      const entries = stems.get(key.slice(0, i));
      if (!entries) continue;
      for (const entry of entries) {
        if (capital ? entry.lowerOnly : entry.upperOnly) continue;
        const ending = entry.endings.split("|").find(part => plain(part) === key.slice(i));
        if (ending === undefined) continue;
        const spelling = (entry.stem + ending).toLowerCase();
        // Не убираем уже поставленные точки, не меняем регистр и другие буквы.
        const after = word.replace(/[еЕ]/g, (letter, at) =>
          spelling[at] === "ё" ? (letter === "Е" ? "Ё" : "ё") : letter);
        if (after === word || after.toLowerCase() !== spelling) continue;
        found = { after, review:entry.review };
        // Если форма есть в обоих списках, решение оставляем автору.
        if (entry.review) return found;
      }
    }
    return found;
  }

  function find(text){
    if (!/[еЕ]/.test(text)) return [];
    stems ||= index();
    const matches = [];
    // Пропускаем коды полей, адреса, ссылки и идентификаторы целиком.
    const tokens = /(?:https?:\/\/|www\.)[^\s<>"«»]+|[\p{L}\d._%+-]+@[\p{L}\d.-]+\.\p{L}+|\{[^{}\r\n]*\}|\\[nt]|[\p{L}\p{M}\d_]+/giu;
    for (const {0:word, index:start} of text.matchAll(tokens)) {
      if (word.length > 64 || !/^[а-яё]+$/i.test(word) || !/[еЕ]/.test(word)) continue;
      if (word.length <= 3 && /^[А-ЯЁ]+$/.test(word) && word !== "ВСЕ") continue;
      // «мед. училище», «мед. центр» и аналогичные сокращения.
      if (/^\.[ \u00a0\t]+(?:[а-яё]|[А-ЯЁ]{2})/.test(text.slice(start + word.length, start + word.length + 16))) continue;
      const match = lookup(word);
      if (match) matches.push({ start, before:word, ...match });
    }
    return matches;
  }

  function replace(text, matches){
    const chunks = [];
    let start = 0;
    for (const item of matches) {
      if (item.review && !item.accepted) continue;
      chunks.push(text.slice(start, item.start), item.after);
      start = item.start + item.before.length;
    }
    return chunks.join("") + text.slice(start);
  }

  const sentences = typeof Intl.Segmenter === "function" && new Intl.Segmenter("ru", {granularity:"sentence"});
  function sentence(text, item){
    const end = item.start + item.before.length;
    // Сначала раскрываем коды пробелов и переносов, чтобы не обрезать их на границе фразы.
    const left = renderText(text.slice(0, item.start));
    const right = renderText(text.slice(end));
    const part = sentences && sentences.segment(left + item.before + right).containing(left.length);
    let before = (part ? left.slice(part.index) : left.split(/\n|[.!?…]\s+/).pop()).trimStart();
    let after = (part ? part.segment.slice(left.length - part.index + item.before.length) :
      right.split(/\n|(?<=[.!?…])\s+/)[0]).trimEnd();
    if (before.length > 110) before = "…" + before.slice(-110).replace(/^\S*\s/, "");
    if (after.length > 110) after = after.slice(0, 110).replace(/\s\S*$/, "") + "…";
    return { before, after };
  }

  function choose(fields){
    const steps = fields.flatMap(({field, text, matches}) =>
      matches.filter(item => item.review).map(item => ({field, text, matches, item})));
    const dialog = document.createElement("dialog");
    dialog.id = "yoDialog";
    dialog.className = "csv-matrix-dialog";
    dialog.setAttribute("aria-labelledby", "yoQuestion");
    dialog.setAttribute("aria-describedby", "yoSentence");
    dialog.innerHTML = `
      <header>
        <button type="button" class="btn icon" id="yoBack" aria-label="К предыдущему слову" title="К предыдущему слову">${uiIcon("back")}</button>
        <span class="yo-field"></span>
        <button type="button" class="btn icon" id="yoCancel" aria-label="Закрыть без изменений" title="Закрыть без изменений">${uiIcon("close")}</button>
      </header>
      <div id="yoSentence" lang="ru" translate="no" tabindex="-1" autofocus></div>
      <div id="yoQuestion">Заменить «е» на «ё»?</div>
      <div class="yo-choices" role="group" aria-labelledby="yoQuestion">
        <button type="button" class="btn" id="yoReplace">Да, заменить</button>
        <button type="button" class="btn" id="yoKeep">Нет, оставить «е»</button>
      </div>`;
    i18nApplyDom(dialog);
    const back = dialog.querySelector("#yoBack");
    const context = dialog.querySelector("#yoSentence");
    const title = dialog.querySelector(".yo-field");
    let index = 0;
    function showStep(){
      const {field, text, matches, item} = steps[index];
      const label = field.labels[0]?.textContent || document.getElementById(field.getAttribute("aria-labelledby"))?.textContent;
      const progress = steps.length > 1 ? (index + 1) + " " + L("из {n}", {n:steps.length}) : "";
      title.textContent = label && progress ? `${label} (${progress})` : label || progress;
      back.hidden = index === 0;

      // Позиции слов сохраняются при замене е → ё. Учитываем уже принятые решения.
      const {before, after} = sentence(replace(text, matches), item);
      const mark = document.createElement("mark");
      for (let i = 0; i < item.after.length; i++) {
        if (item.before[i] === item.after[i]) mark.append(item.after[i]);
        else {
          const letter = document.createElement("b");
          letter.textContent = item.after[i];
          mark.append(letter);
        }
      }
      context.replaceChildren(before, mark, after);
      context.focus();
      dialog.scrollTop = 0;
    }
    function answer(accepted){
      steps[index].item.accepted = accepted;
      if (++index === steps.length) dialog.close("apply");
      else showStep();
    }
    dialog.querySelector("#yoReplace").onclick = () => answer(true);
    dialog.querySelector("#yoKeep").onclick = () => answer(false);
    dialog.querySelector("#yoCancel").onclick = () => dialog.close();
    back.onclick = () => {
      steps[--index].item.accepted = false;
      showStep();
    };
    return new Promise(resolve => {
      dialog.onclose = () => { dialog.remove(); resolve(dialog.returnValue === "apply"); };
      showStep();
      document.body.append(dialog);
      dialog.showModal();
    });
  }

  return { find, replace, choose };
})();
