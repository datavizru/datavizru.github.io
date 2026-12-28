// Preview coordinates are independent of project dimensions and export geometry.
const ZOOM_MIN = 0.1, ZOOM_MAX = 5, ZOOM_STEP = 0.1;
const ZOOM_WHEEL_SENS = 0.0012;
const ZOOM_PINCH_SENS = 0.012;
let zoom = 1, panX = 0, panY = 0;

function clampZoom(z){
  // A fitted page can be smaller than the usual minimum in a short window.
  const min = Math.min(ZOOM_MIN, zoom);
  return Math.min(ZOOM_MAX, Math.max(min, Math.round(z * 100) / 100));
}
function applyTransform(){
  const vp = document.querySelector(".viewport");
  if (vp) vp.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
  const lbl = document.querySelector("#zoomLabel");
  if (lbl) lbl.textContent = Math.round(zoom * 100) + "%";
}
function setZoom(z){
  zoom = clampZoom(z);
  applyTransform();
}
function resetView(){
  zoom = 1;
  panX = 0;
  panY = 0;
  applyTransform();
}

// Keep a fitting document at 100% on open. The explicit Fit button may
// enlarge it. A hidden mobile workspace has no measurable rectangle yet.
function fitCanvas({ w, h }, { onOpen = false } = {}){
  const content = document.querySelector(".content");
  const controls = document.querySelector(".zoom-controls");
  const cw = content.clientWidth, ch = content.clientHeight;
  if (onOpen && w <= cw && h <= ch) {
    resetView();
    return true;
  }
  const gap = controls.offsetTop;
  const toolbarBottom = gap + controls.offsetHeight;
  const width = cw - 2 * gap;
  const height = ch - toolbarBottom - 2 * gap;
  if (width <= 0 || height <= 0) return false;
  zoom = Math.min(ZOOM_MAX, width / w, height / h);
  panX = 0;
  // Center the document in the remaining space below the toolbar.
  panY = toolbarBottom / 2;
  applyTransform();
  return true;
}

function bindZoom(onFit){
  const $ = selector => document.querySelector(selector);
  const content = $(".content");
  let spaceDown = false, dragStart = null;
  function isTypingTarget(el){
    return el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
  }

  $("#zoomIn").addEventListener("click", () => setZoom(zoom + ZOOM_STEP));
  $("#zoomOut").addEventListener("click", () => setZoom(zoom - ZOOM_STEP));
  $("#zoomFit").addEventListener("click", onFit);
  $("#zoomReset").addEventListener("click", resetView);
  $("#zoomLabel").addEventListener("click", resetView);

  window.addEventListener("keydown", e => {
    if (e.code === "Space" && !spaceDown && !isTypingTarget(e.target) &&
        !e.target.closest?.("dialog, button:focus-visible, summary:focus-visible")) {
      spaceDown = true; content.classList.add("space-pan"); e.preventDefault();
    }
  });
  window.addEventListener("keyup", e => {
    if (e.code === "Space") {
      spaceDown = false;
      content.classList.remove("space-pan");
    }
  });
  content.addEventListener("wheel", e => {
    if (isTypingTarget(document.activeElement)) return;
    if (e.target.closest(".canvas-controls")) return;
    e.preventDefault();
    e.stopPropagation();
    if (Math.abs(e.deltaY) <= 0.5 && Math.abs(e.deltaX) <= 0.5) return;
    if (e.metaKey || e.ctrlKey) {
      // On macOS a trackpad pinch also sends Ctrl+wheel.
      const pinch = e.ctrlKey && !e.metaKey && /Mac|iPod|iPhone|iPad/.test(navigator.platform || "");
      const sens = pinch ? ZOOM_PINCH_SENS : ZOOM_WHEEL_SENS;
      const next = clampZoom(zoom * Math.exp(-e.deltaY * sens));
      if (next === zoom) return;
      zoom = next;
    } else {
      if (Math.abs(e.deltaX) > 0.5) panX -= e.deltaX;
      if (Math.abs(e.deltaY) > 0.5) panY -= e.deltaY;
    }
    applyTransform();
  }, { passive: false, capture: true });
  content.addEventListener("mousedown", e => {
    if (e.target.closest(".canvas-controls")) return;
    if (!(spaceDown && e.button === 0) && e.button !== 1) return;
    dragStart = { x: e.clientX - panX, y: e.clientY - panY };
    content.classList.add("canvas-pan", "panning");
    e.preventDefault();
  });
  content.addEventListener("auxclick", e => {
    if (e.button === 1) e.preventDefault();
  });
  window.addEventListener("mousemove", e => {
    if (!dragStart) return;
    panX = e.clientX - dragStart.x;
    panY = e.clientY - dragStart.y;
    applyTransform();
  });
  window.addEventListener("mouseup", () => {
    if (!dragStart) return;
    dragStart = null;
    content.classList.remove("panning", "canvas-pan");
  });
}
