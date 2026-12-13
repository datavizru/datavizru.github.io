// Facets share the editor's encodings, font metrics and export pipeline.
function facetDefaults() {
  return {
    mode: "off", column: "", row: "",
    columnFormat: "{value}", rowFormat: "{value}",
    columnTitles: {}, rowTitles: {}
  };
}

function facetStyleDefaults() {
  return {
    columns: 2, align: "left", columnGap: 20, rowGap: 24,
    showTitles: true, position: "top", titleTop: 0, titleBottom: 8,
    xScale: "shared", yScale: "shared",
    xTitle: "each", yTitle: "each", xLabels: "each", yLabels: "each"
  };
}

function facetStyle(input = {}) {
  const style = facetStyleDefaults();
  for (const [key, value] of Object.entries(style)) {
    if (typeof input[key] !== typeof value) continue;
    if (typeof value !== "number") style[key] = input[key];
    else if (Number.isFinite(input[key])) style[key] = Math.max(0, input[key]);
  }
  style.columns = Math.max(1, Math.floor(style.columns));
  return style;
}

function facetsEnabled() {
  const { mode, column, row } = state.facets;
  return !!column && (mode === "wrap" || (mode === "matrix" && !!row && row !== column));
}

function facetFields() {
  if (!facetsEnabled()) return [];
  return state.facets.mode === "matrix" ? [state.facets.column, state.facets.row] : [state.facets.column];
}

function facetKeys(rows, field) {
  return [...new Set(rows.map(row => row[field] ?? ""))];
}

function facetTitle(facets, dim, value) {
  const titles = facets[dim + "Titles"];
  if (titles && Object.hasOwn(titles, value)) return String(titles[value]);
  return String(facets[dim + "Format"] ?? "{value}").replaceAll("{value}", () => String(value));
}

// Only observed records are stored. Missing matrix combinations get an empty plot.
function facetGrid(rows, facets, style) {
  const matrix = facets.mode === "matrix";
  const columns = facetKeys(rows, facets.column);
  const rowKeys = matrix ? facetKeys(rows, facets.row) : [];
  const count = matrix ? columns.length : Math.min(style.columns, columns.length);
  const height = matrix ? rowKeys.length : count ? Math.ceil(columns.length / count) : 0;
  const colIndex = new Map(columns.map((key, index) => [key, index]));
  const rowIndex = new Map(rowKeys.map((key, index) => [key, index]));
  const groups = new Map();
  for (const row of rows) {
    const index = colIndex.get(row[facets.column] ?? "")
      + (matrix ? rowIndex.get(row[facets.row] ?? "") * count : 0);
    if (!groups.has(index)) groups.set(index, []);
    groups.get(index).push(row);
  }
  return { matrix, columns, rowKeys, count, height, groups };
}

function facetHeading(text, style, width, x, y, angle = 0) {
  const lines = [];
  for (const line of svgChromeTextLines(text, style, width)) {
    if (measureSvgTextWidth(line, style) <= width) {
      lines.push(line);
      continue;
    }
    // Long names without spaces must stay within the facet.
    let part = "";
    for (const char of line) {
      if (part && measureSvgTextWidth(part + char, style) > width) {
        lines.push(part);
        part = "";
      }
      part += char;
    }
    lines.push(part);
  }
  const lineHeight = lineHeightPx(style.size, style.lineHeight);
  const height = lines.length * lineHeight;
  const align = style.align;
  const offset = align === "right" ? width : align === "center" ? width / 2 : 0;
  const mark = {
    type: "text",
    encode: { update: {
      text: { value: lines }, angle: { value: angle },
      x: { value: x + (angle ? 0 : offset) }, y: { value: y + (angle ? -offset : 0) },
      align: { value: align }, baseline: { value: "middle" },
      font: { value: chartFontFamily(style.font) }, fontSize: { value: style.size },
      fontStyle: { value: fs(style.italic) }, fontWeight: { value: tw(style) },
      lineHeight: { value: lineHeight }, fill: { value: withAlpha(style.color, style.opacity) }
    } }
  };
  return { mark, height, lineHeight };
}

function facetLayout(grid, width, height) {
  const s = state.style.facets;
  const { count, height: rows, matrix, columns, rowKeys } = grid;
  const headings = [];
  if (!count || !rows || width <= (count - 1) * s.columnGap || height <= (rows - 1) * s.rowGap) return null;
  let left = 0, top = 0, right = width, bottom = height;
  const text = state.style.text;
  for (const axis of ["x", "y"]) {
    if (s[axis + "Title"] !== "shared" || !state.style.axes[axis].title.show) continue;
    const key = "axisTitle" + axis.toUpperCase();
    const label = axisTitle(key);
    if (!label) continue;
    const horizontal = axis === "x";
    const side = axisOrient(axis);
    const style = { ...text[key], align: horizontal ? axisTitleAlignX() : "center" };
    const title = facetHeading(label, style, horizontal ? width : height, 0, 0, horizontal ? 0 : -90);
    const gap = axisTitleGap(axis);
    if (side === "bottom") bottom -= title.height + gap;
    if (side === "right") right -= title.height + gap;
    const enc = title.mark.encode.update;
    if (horizontal) enc.y.value += (side === "top" ? 0 : bottom + gap) + title.lineHeight / 2;
    else {
      enc.x.value += (side === "left" ? 0 : right + gap) + title.lineHeight / 2;
      enc.y.value += height;
    }
    if (side === "top") top += title.height + gap;
    if (side === "left") left += title.height + gap;
    headings.push(title.mark);
  }

  const titleStyle = text.facetTitle;
  let rowTitleWidth = 0;
  if (matrix && s.showTitles) {
    for (const value of rowKeys) {
      const label = renderText(facetTitle(state.facets, "row", value));
      for (const line of label.split("\n")) rowTitleWidth = Math.max(rowTitleWidth, measureSvgTextWidth(line, titleStyle));
    }
    rowTitleWidth = Math.min(Math.ceil(rowTitleWidth), (right - left) / 4);
    if (rowTitleWidth) left += rowTitleWidth + s.titleBottom;
  }
  const cellW = (right - left - (count - 1) * s.columnGap) / count;
  if (cellW <= 0) return null;
  const titles = s.showTitles ? columns.map(value =>
    facetHeading(facetTitle(state.facets, "column", value), titleStyle, cellW, 0, 0)) : [];
  let band = 0;
  for (const title of titles) band = Math.max(band, title.height);
  if (band) band += s.titleTop + s.titleBottom;
  const cellH = (bottom - top - (rows - 1) * s.rowGap - band * (matrix ? 1 : rows)) / rows;
  if (cellH <= 0) return null;
  for (const axis of ["x", "y"]) {
    const { ticks, title } = state.style.axes[axis];
    const label = "axisTitle" + axis.toUpperCase();
    const titleSpace = title.show && s[axis + "Title"] === "each" && axisTitle(label)
      ? text[label].size + axisTitleGap(axis) : 0;
    if ((axis === "x" ? cellH : cellW) <= titleSpace + (ticks.show ? ticks.length : 0)) return null;
  }
  const above = s.position === "top";
  const cells = [];
  const length = matrix ? count * rows : columns.length;
  const empty = count * rows - length;
  const lastOffset = s.align === "right" ? empty : s.align === "center" ? empty / 2 : 0;
  for (let i = 0; i < length; i++) {
    const col = i % count, row = Math.floor(i / count);
    const last = row === rows - 1;
    const offset = last ? lastOffset : 0;
    const aboveGap = row === rows - 2 && (col < lastOffset || col >= count - empty + lastOffset);
    const x = left + (col + offset) * (cellW + s.columnGap);
    const y = top + row * (cellH + s.rowGap + (matrix ? 0 : band)) + (above ? band : 0);
    const title = titles[i];
    if (title?.height) {
      const pos = title.mark.encode.update;
      pos.x.value += x;
      pos.y.value += (above ? y - band : matrix ? bottom - band : y + cellH) + s.titleTop + title.lineHeight / 2;
      headings.push(title.mark);
    }
    if (col === 0 && rowTitleWidth) {
      const rowTitle = facetHeading(facetTitle(state.facets, "row", rowKeys[row]), titleStyle,
        rowTitleWidth, left - rowTitleWidth - s.titleBottom, y + cellH / 2);
      if (rowTitle.height > cellH) return null;
      if (rowTitle.height) {
        rowTitle.mark.encode.update.y.value -= (rowTitle.height - rowTitle.lineHeight) / 2;
        headings.push(rowTitle.mark);
      }
    }
    cells.push({
      x, y, rows: grid.groups.get(i) || [],
      edge: { top: row === 0, bottom: last || aboveGap, left: col === 0, right: col === count - 1 || i === length - 1 }
    });
  }
  return { cellW, cellH, cells, headings };
}

// Compile each chart in its own Vega scope. Scales, stack transforms and window
// operations then use local data while the document remains a single Vega view.
function facetGroup(cell, spec) {
  const { data, axes, scales, marks, style, encode, signals = [] } = spec;
  // Vega's size-dependent tickCount can silently discard explicit ticks in a small cell.
  for (const axis of axes || []) {
    const labels = state.style.axes[axis.scale]?.labels;
    if (axis.values && (labels?.numericStep || labels?.numericTicks || labels?.timeTicks)) {
      delete axis.tickCount;
    }
  }
  return {
    type: "group", style, data, axes, scales, marks,
    signals: [
      { name: "width", update: "facetWidth" }, { name: "height", update: "facetHeight" },
      ...signals
    ],
    encode: { update: {
      ...encode?.update,
      x: { signal: "facetLeft", offset: cell.x }, y: { signal: "facetTop", offset: cell.y },
      width: { signal: "facetWidth" }, height: { signal: "facetHeight" }
    } }
  };
}

function createFacetView(host, width, height) {
  const grid = facetGrid(currentValues(), state.facets, state.style.facets);
  const layout = facetLayout(grid, width, height);
  if (!layout) return null;
  const { cellW, cellH, cells, headings } = layout;
  if (isBarStack(state.chartType)) ensureStackedBarSeries();
  if (isHeatmap(state.chartType)) ensureHeatmapSeriesField();
  const shared = {};
  for (const which of ["x", "y"]) shared[which] = axisTickLayout(which);
  const marks = [];
  let config;
  for (const cell of cells) {
    const spec = compileChartVegaSpec({ ...cell, shared, cellW, cellH });
    config = spec.config;
    marks.push(facetGroup(cell, spec));
  }
  // A single color domain also supplies the document legend.
  const scales = marks[0].scales?.filter(scale => scale.name === "color" && Array.isArray(scale.domain)) || [];
  if (scales.length) {
    for (const group of marks) group.scales = group.scales.filter(scale => scale.name !== "color");
  }
  const spec = {
    width, height, padding: 0, autosize: "none", config, scales,
    signals: [
      { name: "facetLeft", value: 0 }, { name: "facetTop", value: 0 },
      { name: "facetWidth", value: cellW }, { name: "facetHeight", value: cellH }
    ],
    marks: [...marks, ...headings]
  };
  const view = new vega.View(vega.parse(spec), { renderer: "none" });
  try {
    // Reserve identical axis gutters throughout the grid, measured in actual fonts.
    view.run();
    let left = 0, top = 0, right = 0, bottom = 0;
    for (const [i, group] of view.scenegraph().root.items[0].items.entries()) {
      if (i >= cells.length) break;
      const { x, y } = cells[i];
      const b = group.bounds;
      left = Math.max(left, x - b.x1);
      top = Math.max(top, y - b.y1);
      right = Math.max(right, b.x2 - x - cellW);
      bottom = Math.max(bottom, b.y2 - y - cellH);
    }
    const w = cellW - Math.ceil(left) - Math.ceil(right);
    const h = cellH - Math.ceil(top) - Math.ceil(bottom);
    if (w <= 0 || h <= 0) {
      view.finalize();
      return null;
    }
    view.signal("facetLeft", Math.ceil(left)).signal("facetTop", Math.ceil(top))
      .signal("facetWidth", w).signal("facetHeight", h);
    return view.renderer("svg").initialize(host).run();
  } catch (error) {
    view.finalize();
    throw error;
  }
}
