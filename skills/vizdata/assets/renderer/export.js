/* ════════════════════════ ЭКСПОРТ ════════════════════════ */
function downloadURL(url, name){
  const a = document.createElement("a"); a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
}
function downloadBlob(content, name, type){
  const url = URL.createObjectURL(new Blob([content], {type}));
  downloadURL(url, name); setTimeout(()=>URL.revokeObjectURL(url), 1500);
}
function chartFramePlotOffset(){
  const plot = document.getElementById("chromePlot");
  const frame = document.getElementById("chartFrame");
  if (!plot || !frame) return { x: 0, y: 0, w: plotW, h: plotH };
  return {
    x: plot.offsetLeft,
    y: plot.offsetTop,
    w: plot.offsetWidth || plotW,
    h: plot.offsetHeight || plotH
  };
}
function exportFrameLayout(){
  const p = ensurePadding();
  const W = state.size.width;
  const H = state.size.height;
  const contentX = p.chart.left;
  const contentW = Math.max(MIN_CHART_WIDTH, W - p.chart.left - p.chart.right);
  const innerH = Math.max(MIN_CHART_HEIGHT, H - p.chart.top - p.chart.bottom);
  frameContentW = contentW;
  const ch = chromeHeights();
  const tx = state.texts;
  const titleTxt = renderText(tx.title).trim();
  const subtitleTxt = renderText(tx.subtitle).trim();
  const commentTxt = renderText(tx.comment).trim();
  const fc = renderText(tx.footerCopyright).trim();
  const footerSrc = renderText(tx.footerSources).trim();
  const hasFooter = !!(fc || footerSrc);
  const hasLegend = showChartLegend();
  let y = p.chart.top;
  const blocks = {};
  if (titleTxt) {
    blocks.title = { x: contentX, y, w: contentW };
    y += ch.title;
  }
  if (subtitleTxt) {
    blocks.subtitle = { x: contentX, y, w: contentW };
    y += ch.subtitle;
  }
  if (hasLegend) {
    blocks.legend = { x: contentX, y, w: contentW };
    y += ch.legend;
  }
  const plotBlockH = Math.max(MIN_CHART_HEIGHT, innerH - (y - p.chart.top) - ch.comment - (hasFooter ? ch.footer : 0));
  blocks.plot = { x: contentX, y, w: contentW, h: plotBlockH };
  y += plotBlockH;
  if (commentTxt) {
    blocks.comment = { x: contentX, y, w: contentW };
    y += ch.comment;
  }
  if (hasFooter) {
    blocks.footer = { x: contentX, y, w: contentW };
  }
  return { W, H, p, contentX, contentW, blocks };
}
function flattenVegaSvgInner(chartSvg){
  const m = String(chartSvg || "").match(/<svg[^>]*>([\s\S]*)<\/svg>/i);
  return (m ? m[1] : chartSvg).trim();
}
function parseVegaSvgRoot(chartSvg, fallbackW, fallbackH){
  const tag = String(chartSvg || "").match(/<svg[^>]*>/i)?.[0] || "";
  const wM = tag.match(/\bwidth=["']([^"']+)["']/i);
  const hM = tag.match(/\bheight=["']([^"']+)["']/i);
  const vbM = tag.match(/viewBox=["']([^"']+)["']/i);
  const w = wM ? parseFloat(wM[1]) : fallbackW;
  const h = hM ? parseFloat(hM[1]) : fallbackH;
  const viewBox = vbM ? vbM[1] : `0 0 ${w} ${h}`;
  return {
    inner: flattenVegaSvgInner(chartSvg),
    w: isFinite(w) && w > 0 ? w : fallbackW,
    h: isFinite(h) && h > 0 ? h : fallbackH,
    viewBox
  };
}
function exportPlotSlotFromDom(){
  const plot = document.getElementById("chromePlot");
  const p = ensurePadding();
  const contentX = p.chart.left;
  const contentW = Math.max(MIN_CHART_WIDTH, state.size.width - p.chart.left - p.chart.right);
  if (!plot) {
    const outer = { x: contentX, y: p.chart.top, w: contentW, h: Math.max(MIN_CHART_HEIGHT, plotH || 200) };
    return plotChartSlot(outer);
  }
  const outer = {
    x: plot.offsetLeft,
    y: plot.offsetTop,
    w: Math.max(MIN_CHART_WIDTH, plot.clientWidth || plotW),
    h: Math.max(MIN_CHART_HEIGHT, plot.clientHeight || plotH)
  };
  return plotChartSlot(outer);
}
function chromeRectsForExport(){
  const frame = document.getElementById("chartFrame");
  if (!frame) return null;
  const fr = frame.getBoundingClientRect();
  const rel = id => {
    const el = document.getElementById(id);
    if (!el || el.hidden) return null;
    const r = el.getBoundingClientRect();
    return {
      x: Math.round((r.left - fr.left) * 100) / 100,
      y: Math.round((r.top - fr.top) * 100) / 100,
      w: Math.round(r.width * 100) / 100,
      h: Math.round(r.height * 100) / 100
    };
  };
  return {
    title: rel("chromeTitle"),
    subtitle: rel("chromeSubtitle"),
    legend: rel("chromeLegend"),
    plot: rel("chromePlot"),
    comment: rel("chromeComment"),
    footer: rel("chromeFooter")
  };
}
function measureVegaSvgBBox(chartSvg, plotW, plotH){
  const root = parseVegaSvgRoot(chartSvg, plotW, plotH);
  const NS = "http://www.w3.org/2000/svg";
  const probe = document.createElementNS(NS, "svg");
  probe.setAttribute("width", String(plotW));
  probe.setAttribute("height", String(plotH));
  probe.setAttribute("viewBox", root.viewBox);
  probe.setAttribute("xmlns", NS);
  probe.innerHTML = root.inner;
  probe.setAttribute("aria-hidden", "true");
  Object.assign(probe.style, {
    position: "fixed", left: "-99999px", top: "0",
    visibility: "hidden", pointerEvents: "none"
  });
  document.body.appendChild(probe);
  let box;
  try {
    box = probe.getBBox();
  } catch (e) {
    box = { x: 0, y: 0, width: plotW, height: plotH };
  }
  document.body.removeChild(probe);
  const pad = 1;
  return {
    x: box.x - pad,
    y: box.y - pad,
    w: Math.max(1, box.width + pad * 2),
    h: Math.max(1, box.height + pad * 2)
  };
}
function vegaPlotSvgFragment(chartSvg, plot){
  const slotW = Math.round(plot.w);
  const slotH = Math.round(plot.h);
  const root = parseVegaSvgRoot(chartSvg, slotW, slotH);
  const vb = root.viewBox || `0 0 ${slotW} ${slotH}`;
  const markup = `<svg class="chart-export-plot" xmlns="http://www.w3.org/2000/svg" `
    + `x="${plot.x}" y="${plot.y}" width="${slotW}" height="${slotH}" viewBox="${vb}" `
    + `preserveAspectRatio="xMidYMid meet" overflow="${hasEndLabels() ? "visible" : "hidden"}">${root.inner}</svg>`;
  return { defs: "", markup };
}
function escSvgText(s){
  return String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escSvgAttr(s){
  return escSvgText(s).replace(/"/g, "&quot;");
}
function svgNum(v){
  return Math.round((+v || 0) * 100) / 100;
}
function svgTextAnchor(align){
  return align === "center" ? "middle" : align === "right" ? "end" : "start";
}
function svgFontFamilyAttr(fontCss){
  return escSvgAttr(chartFontFamily(fontCss || DEFAULT_CHART_FONT));
}
function svgChromeTextLines(text, T, maxWidth){
  const raw = renderText(text).trim();
  if (!raw) return [];
  const wrapped = wrapText(raw, {
    font: T.font, size: T.size, weight: tw(T), bold: T.bold, italic: T.italic
  }, maxWidth);
  return Array.isArray(wrapped) ? wrapped : [wrapped];
}
function svgChromeTextBlock(x, y, width, text, T, padTop, padBottom){
  const lines = svgChromeTextLines(text, T, width);
  if (!lines.length) return "";
  const lh = lineHeightPx(T.size || 12, T.lineHeight);
  const size = T.size || 12;
  const anchor = svgTextAnchor(T.align);
  const tx = T.align === "center" ? x + width / 2 : T.align === "right" ? x + width : x;
  const y0 = y + firstBaselineY(T, padTop);
  const fam = svgFontFamilyAttr(T.font);
  const fill = escSvgAttr(withAlpha(T.color, T.opacity));
  const tspans = lines.map((line, i) =>
    `<tspan x="${tx}" ${i === 0 ? `y="${y0}"` : `dy="${lh}"`}>${escSvgText(line)}</tspan>`
  ).join("");
  return `<text class="chart-export-text" text-anchor="${anchor}" font-family="${fam}" font-size="${size}" font-weight="${tw(T)}" font-style="${fs(T.italic)}" fill="${fill}">${tspans}</text>`;
}
function measureSvgTextWidth(text, T){
  const fam = chartFontFamily(T.font || DEFAULT_CHART_FONT);
  const w = T.weight != null ? T.weight : (T.bold ? boldWeightFor(T.font) : regularWeightFor(T.font));
  _measureCtx.font = `${T.italic ? "italic " : ""}${w} ${T.size || 12}px ${fam}, sans-serif`;
  return _measureCtx.measureText(text).width;
}
function exportTypographicSeriesLegendSvg(x, y, layout){
  if (!layout.entries.length) return "";
  const T = state.style.text.legendLabel;
  let body = "";
  for (const entry of layout.entries) {
    const {item, width, height} = entry;
    const left = x + entry.x, top = y + entry.y;
    const color = escSvgAttr(item.markerColor);
    if (item.shape === "circle") {
      body += `<circle class="chart-legend-marker" cx="${svgNum(left + width / 2)}" cy="${svgNum(top + height / 2)}" `
        + `r="${svgNum(height / 2)}" fill="${color}"/>`;
    } else if (item.shape === "line") {
      const cy = svgNum(top + height / 2);
      body += `<line class="chart-legend-marker" x1="${svgNum(left)}" y1="${cy}" x2="${svgNum(left + width)}" y2="${cy}" `
        + `stroke="${color}" stroke-width="${svgNum(height)}" stroke-linecap="butt"/>`;
    } else {
      body += `<rect class="chart-legend-marker" x="${svgNum(left)}" y="${svgNum(top)}" `
        + `width="${svgNum(width)}" height="${svgNum(height)}" fill="${color}"/>`;
    }
    body += `<text class="chart-export-text" x="${svgNum(x + entry.textX)}" y="${svgNum(y + entry.textY)}" `
      + `fill="${escSvgAttr(item.labelColor)}">${escSvgText(item.name)}</text>`;
  }
  return `<g class="chart-legend-series" text-anchor="start" font-family="${svgFontFamilyAttr(T.font)}" `
    + `font-size="${T.size || 12}" font-weight="${tw(T)}" font-style="${fs(T.italic)}">${body}</g>`;
}
function exportHeatmapLegendSvg(x, y, width, padTop, layout = heatmapLegendLayout(width), gradId = "hmGradExport"){
  if (!isHeatmap(state.chartType) || !state.style.showLegend) return "";
  const top = y + (padTop || 0);
  const stopsSvg = heatmapLegendStops(heatmapValueField()).map(s =>
    `<stop offset="${(s.off * 100).toFixed(2)}%" stop-color="${escSvgAttr(s.color)}"/>`
  ).join("");
  let out = `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="0">${stopsSvg}</linearGradient></defs>`;
  out += `<rect x="${svgNum(x + layout.gradX)}" y="${svgNum(top + layout.gradY)}" width="${svgNum(layout.gradLen)}" height="${layout.gradHeight}" fill="url(#${gradId})"/>`;
  return out + legendEndpointSvg(x, top, layout.labels);
}
function exportChromeLegendSvg(block){
  if (!block) return "";
  const p = ensurePadding(), tx = state.texts, T = state.style.text;
  const lp = p.legend;
  const x = block.x, y = block.y, width = block.w;
  const lt = commonLegendTitle();
  let out = "";
  let bodyY = y + (lp.top || 0);
  if (lt) {
    out += svgChromeTextBlock(x, y, width, lt, T.legendTitle, lp.top, 0);
    bodyY += measureTextBlockHeight(lt, T.legendTitle, width) + (lp.titleGap || 0);
  }
  if (state.chartType === "bubble") return out + exportBubbleLegendSvg(x, bodyY, width);
  out += isHeatmap(state.chartType)
    ? exportHeatmapLegendSvg(x, bodyY, width, 0)
    : exportTypographicSeriesLegendSvg(x, bodyY, seriesLegendLayout(width));
  return out;
}
function buildExportChromeTextSvg(which, layout){
  const p = ensurePadding(), tx = state.texts, T = state.style.text;
  const b = (layout || exportFrameLayout()).blocks;
  const titleTxt = renderText(tx.title).trim();
  const subtitleTxt = renderText(tx.subtitle).trim();
  const commentTxt = renderText(tx.comment).trim();
  const footLines = [];
  const fc = renderText(tx.footerCopyright).trim();
  const footerSrc = renderText(tx.footerSources).trim();
  if (footerSrc) footLines.push(footerSrc);
  if (fc) footLines.push(fc);
  const footerTxt = footLines.length === 1 ? footLines[0] : footLines.join("\n");
  let svg = "";
  const top = which === "top" || which === "all";
  const bottom = which === "bottom" || which === "all";
  if (top && b.title && titleTxt) {
    svg += `<g id="chart-text-title">${svgChromeTextBlock(b.title.x, b.title.y, b.title.w, titleTxt, T.title,
      p.title.top, subtitleTxt ? p.title.between : p.title.bottom)}</g>`;
  }
  if (top && b.subtitle && subtitleTxt) {
    svg += `<g id="chart-text-subtitle">${svgChromeTextBlock(b.subtitle.x, b.subtitle.y, b.subtitle.w, subtitleTxt, T.subtitle,
      titleTxt ? 0 : p.title.top, p.title.bottom)}</g>`;
  }
  if (top && b.legend) {
    svg += `<g id="chart-legend">${exportChromeLegendSvg(b.legend)}</g>`;
  }
  if (bottom && b.comment && commentTxt) {
    svg += `<g id="chart-text-comment">${svgChromeTextBlock(b.comment.x, b.comment.y, b.comment.w, commentTxt, T.comment,
      p.comment.top, p.comment.bottom)}</g>`;
  }
  if (bottom && b.footer && footLines.length) {
    svg += `<g id="chart-text-footer">${svgChromeTextBlock(b.footer.x, b.footer.y, b.footer.w, footerTxt, T.footer,
      p.footer.top, p.footer.bottom)}</g>`;
  }
  return svg;
}
async function prepareExportLayout(){
  renderChartChrome();
  forceChartFrameReflow();
  await waitPlotSlotStable(200);
  // Только расчётная вёрстка: getBoundingClientRect() зависит от zoom/pan превью,
  // а заголовки экспортируются из blocks — иначе диаграмма «съезжает» относительно текста.
  const layout = exportFrameLayout();
  frameContentW = layout.contentW;
  const plotOuter = layout.blocks.plot;
  if (!plotOuter) throw new Error(L("нет области графика"));
  const plotInner = plotChartSlot(plotOuter);
  plotW = Math.round(plotInner.w);
  plotH = Math.round(plotInner.h);
  await ensureSpecFonts();
  layout.view = await embedOnce();
  if (!layout.view) throw new Error(L("Недостаточно места для фасетов"));
  layout.plotChart = facetsEnabled() ? { ...plotInner, w: plotW, h: plotH } : plotInner;
  return layout;
}
async function buildExportFrameSvg(existingLayout){
  const layout = existingLayout || await prepareExportLayout();
  const plotSlot = layout.plotChart || plotChartSlot(layout.blocks.plot);
  const { w, h } = docFrameSize();
  const chartSvg = await (layout.view || currentView).toSVG();
  const chromeTop = buildExportChromeTextSvg("top", layout);
  const chromeBottom = buildExportChromeTextSvg("bottom", layout);
  const plotPart = vegaPlotSvgFragment(chartSvg, plotSlot);
  const bg = escSvgAttr(withAlpha(state.style.backgroundColor, state.style.bgOpacity));
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" `
    + `width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">`
    + (plotPart.defs ? `<defs>${plotPart.defs}</defs>` : "")
    + `<rect width="${w}" height="${h}" fill="${bg}"/>`
    + chromeTop
    + plotPart.markup
    + chromeBottom
    + `</svg>`;
}
// Export our generated SVG without requiring an importer to implement nested
// viewports, CSS font loading or rgba() paint. Work on a detached document.
function svgPlotPlacement(x, y, width, height, viewBox){
  const [vx, vy, vw, vh] = viewBox;
  const scale = Math.min(width / vw, height / vh); // xMidYMid meet
  return {
    x: x + (width - vw * scale) / 2 - vx * scale,
    y: y + (height - vh * scale) / 2 - vy * scale,
    scale
  };
}
function simplifySvgPaint(el, attr){
  const value = el.getAttribute(attr);
  if (!value) return;
  const rgba = value === "transparent" ? [0, 0, 0, 0]
    : value.match(/^rgba?\(([^)]+)\)$/i)?.[1].split(",").map(Number);
  if (!rgba || rgba.length < 3 || !rgba.every(Number.isFinite)) return;
  const [r, g, b, alpha = 1] = rgba;
  const hex = [r, g, b].map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
  el.setAttribute(attr, "#" + hex);
  if (alpha < 1) {
    const key = attr === "stop-color" ? "stop-opacity" : attr + "-opacity";
    el.setAttribute(key, alpha * Number(el.getAttribute(key) ?? 1));
  }
}
function simplifySvgLines(text){
  // Both Vega and the document header/footer use one tspan per line.
  let x = Number(text.getAttribute("x")), y = Number(text.getAttribute("y"));
  for (const span of text.children) {
    if (span.hasAttribute("x")) x = Number(span.getAttribute("x"));
    if (span.hasAttribute("y")) y = Number(span.getAttribute("y"));
    x += Number(span.getAttribute("dx"));
    y += Number(span.getAttribute("dy"));
    const line = text.cloneNode(false);
    line.setAttribute("x", x);
    line.setAttribute("y", y);
    line.textContent = span.textContent;
    text.before(line);
  }
  text.remove();
}
function simplifyExportSvg(svg){
  const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
  const root = doc.documentElement;
  const plot = root.querySelector("svg.chart-export-plot");
  if (!plot || doc.querySelector("parsererror")) throw new Error(L("Не удалось упростить SVG"));
  const make = tag => doc.createElementNS(root.namespaceURI, tag);
  const [x, y, w, h] = ["x","y","width","height"].map(key => Number(plot.getAttribute(key)));
  const box = plot.getAttribute("viewBox").trim().split(/[\s,]+/).map(Number);
  const pos = svgPlotPlacement(x, y, w, h, box);
  const frame = make("g");
  frame.id = "chart-plot";
  if (plot.getAttribute("overflow") === "hidden") {
    const defs = make("defs"), clip = make("clipPath"), rect = make("rect");
    clip.id = "chart-plot-clip";
    for (const key of ["x","y","width","height"]) rect.setAttribute(key, plot.getAttribute(key));
    clip.append(rect);
    defs.append(clip);
    root.prepend(defs);
    frame.setAttribute("clip-path", "url(#chart-plot-clip)");
  }
  frame.append(...plot.childNodes);
  plot.replaceWith(frame);
  for (const text of root.querySelectorAll("text")) {
    if (text.firstElementChild?.localName === "tspan") simplifySvgLines(text);
  }
  for (const stop of root.querySelectorAll("stop")) simplifySvgPaint(stop, "stop-color");

  const identity = new DOMMatrix();
  const plotMatrix = identity.translate(pos.x, pos.y).scale(pos.scale);
  const inherited = ["fill", "stroke", "stroke-width", "stroke-miterlimit", "text-anchor",
    "font-family", "font-size", "font-style", "font-weight"];
  let facet = 0;
  function visit(el, parentMatrix){
    const tag = el.localName;
    if (tag === "defs") return;
    if (el.getAttribute("display") === "none" || (tag === "path" && !el.getAttribute("d"))) {
      el.remove();
      return;
    }
    const transform = el.transform?.baseVal.consolidate();
    const m = transform ? parentMatrix.multiply(transform.matrix) : parentMatrix;
    el.removeAttribute("transform");
    if (el.classList.contains("role-scope")) el.id = "chart-facet-" + (++facet);
    for (const attr of ["class", "role", "aria-roledescription", "aria-hidden", "pointer-events"]) {
      el.removeAttribute(attr);
    }
    const group = tag === "g";
    // Clip paths use the local coordinates of the element referencing them.
    const keepTransform = el.hasAttribute("clip-path");
    if (group) {
      for (const name of inherited) {
        if (!el.hasAttribute(name)) continue;
        for (const child of el.children) {
          if (child.localName !== "defs" && !child.hasAttribute(name)) child.setAttribute(name, el.getAttribute(name));
        }
        el.removeAttribute(name);
      }
      const next = el === frame ? plotMatrix : keepTransform ? identity : m;
      for (const child of [...el.children]) visit(child, next);
      if (!el.childElementCount) { el.remove(); return; }
      if (!el.hasAttributes() && el.childElementCount === 1) el.replaceWith(el.firstElementChild);
      if (!keepTransform) return;
    } else {
      if (tag === "path" && el.getAttribute("fill") === "none" && !el.hasAttribute("stroke")) {
        el.remove();
        return;
      }
      simplifySvgPaint(el, "fill");
      simplifySvgPaint(el, "stroke");
    }
    if (m.isIdentity) return;
    if (m.a === 1 && m.b === 0 && m.c === 0 && m.d === 1) {
      const shift = (key, delta) => el.setAttribute(key, Number(el.getAttribute(key)) + delta);
      if (!keepTransform && tag === "line") {
        shift("x1", m.e); shift("y1", m.f); shift("x2", m.e); shift("y2", m.f);
      } else if (!keepTransform && (tag === "text" || tag === "rect")) {
        shift("x", m.e); shift("y", m.f);
      } else if (!keepTransform && tag === "circle") {
        shift("cx", m.e); shift("cy", m.f);
      } else {
        el.setAttribute("transform", `translate(${m.e} ${m.f})`);
      }
    } else {
      el.setAttribute("transform", `matrix(${[m.a,m.b,m.c,m.d,m.e,m.f].join(" ")})`);
    }
  }
  for (const child of [...root.children]) visit(child, identity);
  return new XMLSerializer().serializeToString(root);
}
function loadImageFromUrl(url){
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image load"));
    img.src = url;
  });
}
function canvasSetTextStyle(ctx, T){
  const fam = chartFontFamily(T.font || DEFAULT_CHART_FONT);
  ctx.font = `${T.italic ? "italic " : ""}${tw(T)} ${T.size || 12}px "${fam}", sans-serif`;
  ctx.fillStyle = withAlpha(T.color, T.opacity);
  ctx.textBaseline = "alphabetic";
}
function canvasTextBlock(ctx, x, y, width, text, T, padTop){
  const lines = svgChromeTextLines(text, T, width);
  if (!lines.length) return;
  const lh = lineHeightPx(T.size || 12, T.lineHeight);
  canvasSetTextStyle(ctx, T);
  ctx.textAlign = T.align === "center" ? "center" : T.align === "right" ? "right" : "left";
  const tx = T.align === "center" ? x + width / 2 : T.align === "right" ? x + width : x;
  let ty = y + firstBaselineY(T, padTop);
  lines.forEach(line => {
    ctx.fillText(line, tx, ty);
    ty += lh;
  });
}
function canvasTypographicSeriesLegend(ctx, x, y, layout){
  setLegendMeasureFont(state.style.text.legendLabel);
  ctx.font = _measureCtx.font;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  for (const entry of layout.entries) {
    const {item, width, height} = entry;
    const left = x + entry.x, top = y + entry.y;
    ctx.fillStyle = item.markerColor;
    if (item.shape === "circle") {
      ctx.beginPath();
      ctx.arc(left + width / 2, top + height / 2, height / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(left, top, width, height);
    }
    ctx.fillStyle = item.labelColor;
    ctx.fillText(item.name, x + entry.textX, y + entry.textY);
  }
}
function canvasHeatmapLegend(ctx, x, y, width, padTop){
  if (!isHeatmap(state.chartType) || !state.style.showLegend) return;
  const layout = heatmapLegendLayout(width);
  const top = y + (padTop || 0);
  const gradX = x + layout.gradX, gradY = top + layout.gradY;
  const g = ctx.createLinearGradient(gradX, gradY, gradX + layout.gradLen, gradY);
  heatmapLegendStops(heatmapValueField()).forEach(s => g.addColorStop(s.off, s.color));
  ctx.fillStyle = g;
  ctx.fillRect(gradX, gradY, layout.gradLen, layout.gradHeight);
  canvasLegendEndpoints(ctx, x, top, layout.labels);
}
function canvasChromeLegend(ctx, block){
  if (!block) return;
  const p = ensurePadding(), tx = state.texts, T = state.style.text;
  const lp = p.legend;
  const x = block.x, y = block.y, width = block.w;
  const lt = commonLegendTitle();
  let bodyY = y + (lp.top || 0);
  if (lt) {
    canvasTextBlock(ctx, x, y, width, lt, T.legendTitle, lp.top);
    bodyY += measureTextBlockHeight(lt, T.legendTitle, width) + (lp.titleGap || 0);
  }
  if (state.chartType === "bubble") canvasBubbleLegend(ctx, x, bodyY, width);
  else if (isHeatmap(state.chartType)) canvasHeatmapLegend(ctx, x, bodyY, width, 0);
  else canvasTypographicSeriesLegend(ctx, x, bodyY, seriesLegendLayout(width));
}
function drawExportChromeOnCanvas(ctx, layout){
  const p = ensurePadding(), tx = state.texts, T = state.style.text;
  const b = layout.blocks;
  const titleTxt = renderText(tx.title).trim();
  const subtitleTxt = renderText(tx.subtitle).trim();
  const commentTxt = renderText(tx.comment).trim();
  const footLines = [];
  const fc = renderText(tx.footerCopyright).trim();
  const footerSrc = renderText(tx.footerSources).trim();
  if (footerSrc) footLines.push(footerSrc);
  if (fc) footLines.push(fc);
  const footerTxt = footLines.length === 1 ? footLines[0] : footLines.join("\n");
  if (b.title && titleTxt) {
    canvasTextBlock(ctx, b.title.x, b.title.y, b.title.w, titleTxt, T.title, p.title.top);
  }
  if (b.subtitle && subtitleTxt) {
    const subTop = titleTxt ? 0 : p.title.top;
    canvasTextBlock(ctx, b.subtitle.x, b.subtitle.y, b.subtitle.w, subtitleTxt, T.subtitle, subTop);
  }
  if (b.legend) canvasChromeLegend(ctx, b.legend);
  if (b.comment && commentTxt) {
    canvasTextBlock(ctx, b.comment.x, b.comment.y, b.comment.w, commentTxt, T.comment, p.comment.top);
  }
  if (b.footer && footLines.length) {
    canvasTextBlock(ctx, b.footer.x, b.footer.y, b.footer.w, footerTxt, T.footer, p.footer.top);
  }
}
async function rasterizeChartToPng(scale){
  const layout = await prepareExportLayout();
  const plot = layout.plotChart || plotChartSlot(layout.blocks.plot);
  if (!plot) throw new Error(L("нет области графика"));
  await ensureSpecFonts();
  await document.fonts.ready;
  setStatus(L("PNG {n}×: график…", { n: scale }));
  if (hasEndLabels()) {
    // Растрируем весь документ: отдельный PNG от Vega уже обрезан слотом графика.
    const embedded = await embedFontsInExportSvg(await buildExportFrameSvg(layout));
    const url = URL.createObjectURL(new Blob([embedded.svg], { type: "image/svg+xml;charset=utf-8" }));
    try {
      const img = await loadImageFromUrl(url);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(layout.W * scale);
      canvas.height = Math.round(layout.H * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      return { canvas, note: embedded.note };
    } finally { URL.revokeObjectURL(url); }
  }
  const view = layout.view || currentView;
  if (typeof view.toImageURL !== "function") {
    throw new Error(L("экспорт графика недоступен"));
  }
  const plotUrl = await view.toImageURL("png", scale);
  const plotImg = await loadImageFromUrl(plotUrl);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(layout.W * scale);
  canvas.height = Math.round(layout.H * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.fillStyle = withAlpha(state.style.backgroundColor, state.style.bgOpacity);
  ctx.fillRect(0, 0, layout.W, layout.H);
  const slotW = plot.w;
  const slotH = plot.h;
  ctx.drawImage(plotImg, plot.x, plot.y, slotW, slotH);
  setStatus(L("PNG {n}×: надписи…", { n: scale }));
  drawExportChromeOnCanvas(ctx, layout);
  return { canvas, note: L(" (шрифты как в превью)") };
}
async function exportPNG(scale){
  if (!currentView) return;
  setStatus(L("Экспорт PNG {n}×…", { n: scale }));
  try {
    const { canvas, note } = await rasterizeChartToPng(scale);
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(b => b ? resolve(b) : reject(new Error("PNG")), "image/png");
    });
    if (!blob) throw new Error("PNG");
    const url = URL.createObjectURL(blob);
    downloadURL(url, `chart@${scale}x.png`);
    URL.revokeObjectURL(url);
    setStatus(L("Сохранено: PNG {n}×", { n: scale }) + note);
  } catch (e) {
    setStatus(L("Ошибка PNG: ") + e.message);
    console.error(e);
  } finally {
    render({ immediate: true });
  }
}
function chartFontCssFamilies(){
  const set = new Set();
  for (const k in state.style.text) {
    const fam = state.style.text[k]?.font;
    if (fam) set.add(fam);
  }
  return [...set];
}
function fontCssForExportFamilyName(name){
  if (!name) return null;
  const opt = FONT_OPTIONS.find(([, label]) => label === name);
  if (opt) return opt[0];
  for (const css of LOCAL_FONT_CSS) if (primaryFamily(css) === name) return css;
  if (name === "system-ui") return SYSTEM_FONT;
  if (SVG_SKIP_FONT_LABELS.has(name)) return null;
  return `'${name}', ${guessFontCategory(name)}`;
}
function fontFamiliesFromExportSvg(svg){
  const set = new Set();
  const re = /font-family="([^"]+)"/gi;
  let m;
  while ((m = re.exec(svg))) {
    const first = m[1].split(",")[0].trim().replace(/^['"]|['"]$/g, "");
    if (first) set.add(first);
  }
  return [...set];
}
function collectExportFontFamilies(svg){
  const set = new Set(chartFontCssFamilies());
  set.add(DEFAULT_CHART_FONT);
  for (const s of collectFontSpecs()) set.add(s.fam);
  if (svg) {
    for (const name of fontFamiliesFromExportSvg(svg)) {
      const css = fontCssForExportFamilyName(name);
      if (css) set.add(css);
    }
  }
  return [...set];
}
const SVG_SKIP_FONT_LABELS = new Set(["Системный", "Arial", "Verdana", "Times New Roman", "Georgia"]);
async function fetchAsDataUri(url){
  const abs = new URL(url, document.baseURI).href;
  const res = await fetch(abs);
  if (!res.ok) throw new Error(res.status + " " + abs);
  const blob = await res.blob();
  const buf = await blob.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let bin = "";
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
  }
  const ext = abs.split("?")[0].match(/\.(woff2|woff|otf|ttf)$/i);
  const mime = ext
    ? ({ woff2: "font/woff2", woff: "font/woff", otf: "font/otf", ttf: "font/ttf" })[ext[1].toLowerCase()] || blob.type
    : blob.type || "application/octet-stream";
  return `data:${mime};base64,${btoa(bin)}`;
}
async function localFontFaceCssForExport(famCss){
  const name = primaryFamily(famCss);
  const faces = LOCAL_FONT_FACE_LIST.filter(f => f.family === name);
  if (!faces.length) return "";
  const blocks = [];
  for (const face of faces) {
    try {
      // Use the URL registered for the preview. Its path is already encoded.
      const data = await fetchAsDataUri(face.url);
      blocks.push(`@font-face{font-family:${JSON.stringify(face.family)};src:url(${JSON.stringify(data)}) format(${JSON.stringify(face.format)});font-weight:${face.weight};font-style:${face.style};}`);
    } catch (e) { console.warn("SVG font:", face.url, e); }
  }
  return blocks.join("\n");
}
function svgEscapeStyleCss(css){
  return String(css).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}
function extractSvgFontFaceRules(css){
  const blocks = [];
  const re = /@font-face\s*\{[^}]*\}/g;
  let m;
  while ((m = re.exec(String(css || "")))) blocks.push(m[0]);
  return blocks.join("\n");
}
async function buildSvgEmbeddedFontCss(families){
  const parts = [];
  const list = families || collectExportFontFamilies();
  for (const fam of list) {
    try {
      if (isLocalFontFamily(fam)) parts.push(await localFontFaceCssForExport(fam));
      else parts.push(await ensureBundledFontCss(fam));
    } catch (e) { console.warn("SVG embed font:", fam, e); }
  }
  return parts.filter(Boolean).join("\n");
}
function injectSvgEmbeddedFonts(svg, fontCss){
  if (!fontCss.trim()) return svg;
  const safe = extractSvgFontFaceRules(fontCss);
  if (!safe.trim()) return svg;
  const styleBlock = `<style type="text/css">\n${svgEscapeStyleCss(safe)}\n</style>`;
  if (/<defs[\s>]/i.test(svg)) {
    return svg.replace(/<defs([^>]*)>/i, `<defs$1>${styleBlock}`);
  }
  const m = svg.match(/^(\s*<svg[\s\S]*?>)/i);
  return m ? m[1] + `<defs>${styleBlock}</defs>` + svg.slice(m[1].length) : svg;
}
function injectPlotSvgFontStyles(svg, fontCss){
  if (!fontCss.trim() || !/<svg[^>]*class="chart-export-plot"/i.test(svg)) return svg;
  const safe = extractSvgFontFaceRules(fontCss);
  if (!safe.trim()) return svg;
  const styleBlock = `<style type="text/css">\n${svgEscapeStyleCss(safe)}\n</style>`;
  return svg.replace(/(<svg[^>]*class="chart-export-plot"[^>]*>)/i, `$1${styleBlock}`);
}
async function embedFontsInExportSvg(svg, opts = {}){
  if (opts.skipEmbedFonts) {
    return { svg, embedded: false, note: L(" (без встраивания шрифтов)") };
  }
  try {
    await ensureSpecFonts();
    const fontCss = await buildSvgEmbeddedFontCss(collectExportFontFamilies(svg));
    let out = fontCss.trim() ? injectSvgEmbeddedFonts(svg, fontCss) : svg;
    if (fontCss.trim()) out = injectPlotSvgFontStyles(out, fontCss);
    return {
      svg: out,
      embedded: !!fontCss.trim(),
      note: fontCss.trim() ? L(" (шрифты встроены)") : L(" (шрифты не встроены)")
    };
  } catch (e) {
    console.warn("export font embed:", e);
    return { svg, embedded: false, note: L(" (шрифты не встроены)") };
  }
}
async function exportSVG(opts = {}){
  if (!currentView) return;
  setStatus(L("Экспорт SVG…"));
  try {
    const layout = await prepareExportLayout();
    const svg = await buildExportFrameSvg(layout);
    const result = opts.simplify
      ? { svg: simplifyExportSvg(svg), note: L(" (упрощённый, без шрифтов)") }
      : await embedFontsInExportSvg(svg, opts);
    downloadBlob(result.svg, "chart.svg", "image/svg+xml");
    setStatus(L("Сохранено: SVG") + result.note);
  } finally {
    render({ immediate: true });
  }
}
