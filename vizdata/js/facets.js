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

// Reserve the space actually occupied by axes, titles, markers and other marks.
// Keep the original uniform margins on axes without edge labels.
function facetGutters(grid) {
  const s = state.style.facets;
  const splitX = s.xLabels === "edge" && axisSides("x").length > 0 && axisLabelsShow("x");
  const splitY = s.yLabels === "edge" && axisSides("y").length > 0 && axisLabelsShow("y");
  const column = { left: 0, right: 0 };
  const row = { top: 0, bottom: 0 };
  const columns = Array.from({ length: grid.count }, () => splitY ? { ...column } : column);
  const rows = Array.from({ length: grid.height }, () => splitX ? { ...row } : row);

  // The incomplete row can start half a column in. Keep a uniform pitch
  // between plots in that case, with outer labels reserved once per row.
  const uniformGaps = splitY && !grid.matrix && grid.columns.length % grid.count !== 0;
  const inner = { left: 0, right: 0 };
  function measure(layout, groups) {
    let changed = false;
    function reserve(track, side, extent) {
      // Ignore floating point noise from subtracting fractional cell positions.
      if (extent <= track[side] + 1e-6) return;
      track[side] = Math.ceil(extent);
      changed = true;
    }
    layout.cells.forEach(({ x, y, edge }, i) => {
      const b = groups[i].bounds;
      const col = columns[i % grid.count];
      const row = rows[Math.floor(i / grid.count)];
      const end = edge.right ? columns.at(-1) : col;
      reserve(uniformGaps && !edge.left ? inner : col, "left", x - b.x1);
      reserve(uniformGaps && !edge.right ? inner : end, "right", b.x2 - x - layout.cellW);
      reserve(row, "top", y - b.y1);
      reserve(row, "bottom", b.y2 - y - layout.cellH);
    });
    if (uniformGaps) {
      for (let i = 1; i < columns.length; i++) {
        columns[i].left = inner.left;
        columns[i - 1].right = inner.right;
      }
    }
    return changed;
  }
  return { columns, rows, measure };
}

function facetLayout(grid, width, height, gutters) {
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
    const angle = horizontal ? 0 : -90;
    const style = { ...text[key], align: axisTitleAlign(axis, angle) };
    const gap = axisTitleGap(axis);
    for (const side of axisSides(axis)) {
      const title = facetHeading(label, style, horizontal ? width : height, 0, 0, angle);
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
  const horizontal = gutters?.columns.reduce((sum, col) => sum + col.left + col.right, 0) || 0;
  const cellW = (right - left - horizontal - (count - 1) * s.columnGap) / count;
  if (cellW <= 0) return null;
  const length = matrix ? count * rows : columns.length;
  const empty = count * rows - length;
  const lastOffset = s.align === "right" ? empty : s.align === "center" ? empty / 2 : 0;
  const cells = [];
  const titles = [];
  let band = 0, x = left;
  const pitch = cellW + s.columnGap + (gutters?.columns[0].right || 0) + (gutters?.columns[1]?.left || 0);
  for (let i = 0; i < length; i++) {
    const col = i % count, row = Math.floor(i / count);
    const last = row === rows - 1;
    const aboveGap = row === rows - 2 && (col < lastOffset || col >= count - empty + lastOffset);
    const edge = { top: row === 0, bottom: last || aboveGap, left: col === 0, right: col === count - 1 || i === length - 1 };
    if (edge.left) x = left + (last ? lastOffset * pitch : 0);
    const before = gutters?.columns[col].left || 0;
    const after = gutters?.columns[edge.right ? count - 1 : col].right || 0;
    const columnWidth = before + cellW + after;
    const plotX = x + before;
    cells.push({ x: plotX, rows: grid.groups.get(i) || [], edge });
    if (s.showTitles && i < columns.length) {
      const title = facetHeading(facetTitle(state.facets, "column", columns[i]), titleStyle, cellW, plotX, 0);
      titles.push(title);
      band = Math.max(band, title.height);
    }
    x += columnWidth + s.columnGap;
  }
  if (band) band += s.titleTop + s.titleBottom;
  const vertical = gutters?.rows.reduce((sum, row) => sum + row.top + row.bottom, 0) || 0;
  const cellH = (bottom - top - vertical - (rows - 1) * s.rowGap - band * (matrix ? 1 : rows)) / rows;
  if (cellH <= 0) return null;
  if (!gutters) {
    for (const axis of ["x", "y"]) {
      const { ticks, title } = state.style.axes[axis];
      const label = "axisTitle" + axis.toUpperCase();
      const titleSpace = title.show && s[axis + "Title"] === "each" && axisTitle(label)
        ? text[label].size + axisTitleGap(axis) : 0;
      const required = axisSides(axis).length * (titleSpace + (ticks.show ? ticks.length : 0));
      if ((axis === "x" ? cellH : cellW) <= required) return null;
    }
  }
  const above = s.position === "top";
  let y = top + (above ? band : 0);
  for (let row = 0; row < rows; row++) {
    const inset = gutters?.rows[row] || { top: 0, bottom: 0 };
    const rowHeight = inset.top + cellH + inset.bottom;
    for (let i = row * count; i < Math.min(length, (row + 1) * count); i++) {
      cells[i].y = y + inset.top;
      const title = titles[i];
      if (title?.height) {
        const titleY = above ? y - band : matrix ? bottom - band : y + rowHeight;
        title.mark.encode.update.y.value = titleY + s.titleTop + title.lineHeight / 2;
        headings.push(title.mark);
      }
    }
    if (rowTitleWidth) {
      const rowTitle = facetHeading(facetTitle(state.facets, "row", rowKeys[row]), titleStyle,
        rowTitleWidth, left - rowTitleWidth - s.titleBottom, y + rowHeight / 2);
      if (rowTitle.height > rowHeight) return null;
      if (rowTitle.height) {
        rowTitle.mark.encode.update.y.value -= (rowTitle.height - rowTitle.lineHeight) / 2;
        headings.push(rowTitle.mark);
      }
    }
    y += rowHeight + s.rowGap + (matrix ? 0 : band);
  }
  return { cellW, cellH, cells, headings };
}

// One signal moves the groups and their headings together after measurement.
function facetPositions({ cells, headings }) {
  const positions = cells.map(({ x, y }) => ({ x, y }));
  for (const heading of headings) {
    const { x, y, text } = heading.encode.update;
    positions.push({ x: x.value, y: y.value, text: text.value });
  }
  return positions;
}

// Compile each chart in its own Vega scope. Scales, stack transforms and window
// operations then use local data while the document remains a single Vega view.
function facetGroup(index, spec) {
  const { data, axes, scales, marks, style, encode, signals = [] } = spec;
  // axisTickLayout already chose the ticks. Marker padding can change the cell
  // size, so Vega must not sample those values again based on width or height.
  for (const axis of axes || []) {
    if (Array.isArray(axis.values)) delete axis.tickCount;
  }
  return {
    type: "group", style, data, axes, scales, marks,
    signals: [
      { name: "width", update: "facetWidth" }, { name: "height", update: "facetHeight" },
      ...signals
    ],
    encode: { update: {
      ...encode?.update,
      x: { signal: `facetPositions[${index}].x` }, y: { signal: `facetPositions[${index}].y` },
      width: { signal: "facetWidth" }, height: { signal: "facetHeight" }
    } }
  };
}

// Work in document coordinates after Vega has positioned the axes. Grid lines
// may already extend into the label column, on either side of the panel.
function facetGridPanel(cell) {
  const panel = { x: [], y: [], text: [] };
  for (const mark of cell.items) {
    if (mark.role !== "axis") continue;
    const axis = mark.items[0];
    const x = cell.x + axis.x, y = cell.y + axis.y;
    const horizontal = axis.orient === "left" || axis.orient === "right";
    for (const part of axis.items) {
      if (part.role === "axis-label" || part.role === "axis-title") {
        for (const item of part.items) panel.text.push(item.bounds.clone().translate(x, y));
      } else if (part.role === "axis-grid") {
        for (const line of part.items) {
          if (horizontal) panel.y.push({ pos: y + line.y, start: x + Math.min(line.x, line.x2), end: x + Math.max(line.x, line.x2) });
          else panel.x.push({ pos: x + line.x, start: y + Math.min(line.y, line.y2), end: y + Math.max(line.y, line.y2) });
        }
      }
    }
  }
  return panel;
}

function facetGridSegments(marks, columns) {
  const panels = marks.filter(m => m.marktype === "group").map(m => facetGridPanel(m.items[0]));
  const headings = marks.filter(m => m.marktype === "text").map(m => m.bounds);
  const segments = [];
  for (const ch of ["x", "y"]) {
    const grid = state.style.axes[ch].grid;
    if (!grid.continuous || !axisGridShow(ch)) continue;
    const along = ch === "x" ? "y" : "x";
    const stroke = withAlpha(grid.color, grid.opacity);
    const pad = 2 + grid.width / 2;
    const previous = new Map();
    panels.forEach((panel, i) => {
      const row = Math.floor(i / columns);
      const gapText = new Map();
      for (const { pos, start, end } of panel[ch]) {
        // A short final row may be shifted. Match actual positions rather
        // than tick indices or column numbers, and never skip a neighbour.
        const key = Math.round(pos * 1e5);
        const prev = previous.get(key);
        previous.set(key, { i, row, end });
        if (!prev || prev.end >= start) continue;
        const adjacent = ch === "x" ? prev.row === row - 1 : prev.row === row && prev.i === i - 1;
        if (!adjacent) continue;

        // All the lines crossing this gap share the same list of obstacles.
        if (!gapText.has(prev.i)) {
          gapText.set(prev.i, headings.concat(panels[prev.i].text, panel.text)
            .filter(b => b[along + "2"] + pad > prev.end && b[along + "1"] - pad < start)
            .sort((a, b) => a[along + "1"] - b[along + "1"]));
        }
        let from = prev.end;
        function draw(to) {
          if (to > from) segments.push({ [ch]: pos, [ch + "2"]: pos, [along]: from, [along + "2"]: to,
            stroke, strokeWidth: grid.width });
        }
        for (const box of gapText.get(prev.i)) {
          if (box[ch + "1"] - pad >= pos || box[ch + "2"] + pad <= pos) continue;
          draw(box[along + "1"] - pad);
          from = Math.max(from, box[along + "2"] + pad);
        }
        draw(start);
      }
    });
  }
  return segments;
}

function createFacetView(host, width, height) {
  const grid = facetGrid(chartValues(), state.facets, state.style.facets);
  const layout = facetLayout(grid, width, height);
  if (!layout) return null;
  const { cellW, cellH, cells, headings } = layout;
  if (isBarStack(state.chartType)) ensureStackedBarSeries();
  if (isHeatmap(state.chartType)) ensureHeatmapSeriesField();
  const shared = {};
  const histogram = state.chartType === "histogram" ? histogramData() : null;
  if (histogram) {
    // All cells share bin edges. Size the common Y axis for the tallest
    // individual bar, using only cells that fit in the chart.
    histogram.facetMax = 0;
    for (const cell of cells) {
      cell.histogram = histogramData(cell.rows, histogram);
      for (const bar of cell.histogram.values) histogram.facetMax = Math.max(histogram.facetMax, bar.amount);
    }
  }
  for (const which of ["x", "y"]) shared[which] = axisTickLayout(which, undefined, histogram);
  const marks = [];
  let config;
  for (const cell of cells) {
    const spec = compileChartVegaSpec({ ...cell, shared, cellW, cellH });
    config = spec.config;
    marks.push(facetGroup(marks.length, spec));
  }
  // A single color domain also supplies the document legend.
  const scales = marks[0].scales?.filter(scale => scale.name === "color" && Array.isArray(scale.domain)) || [];
  if (scales.length) {
    for (const group of marks) group.scales = group.scales.filter(scale => scale.name !== "color");
  }
  const positions = facetPositions(layout);
  for (const heading of headings) {
    for (const key of ["x", "y", "text"]) {
      heading.encode.update[key] = { signal: `facetPositions[${marks.length}].${key}` };
    }
    marks.push(heading);
  }
  const spec = {
    width, height, padding: 0, autosize: "none", config, scales,
    signals: [
      { name: "facetPositions", value: positions },
      { name: "facetWidth", value: cellW }, { name: "facetHeight", value: cellH }
    ],
    marks
  };
  const connect = ["x", "y"].some(ch => state.style.axes[ch].grid.continuous && axisGridShow(ch));
  if (connect) {
    spec.data = [{ name: "facetGridSegments", values: [] }];
    // Keep the joins behind axis strokes, just like the grid inside each plot.
    marks.unshift({
      name: "facetGridLinks", type: "rule", aria: false, from: { data: "facetGridSegments" },
      encode: { update: {
        x: { field: "x" }, y: { field: "y" }, x2: { field: "x2" }, y2: { field: "y2" },
        stroke: { field: "stroke" }, strokeWidth: { field: "strokeWidth" }
      } }
    });
  }
  const view = new vega.View(vega.parse(spec), { renderer: "none" });
  try {
    const gutters = facetGutters(grid);
    let fitted = layout;
    // Narrowing a band scale moves the first and last labels towards the
    // edges. Recheck the fitted bounds without recompiling the Vega groups.
    // Stop immediately once the marks fit. Limit retries for labels wider
    // than their entire column, which cannot fit at any plot size.
    for (let pass = 0; pass < 12; pass++) {
      view.run();
      const root = view.scenegraph().root.items[0].items;
      const items = connect ? root.slice(1) : root;
      if (!gutters.measure(fitted, items)) {
        if (connect) view.data("facetGridSegments", facetGridSegments(items, grid.count));
        return view.renderer("svg").initialize(host).run();
      }
      fitted = facetLayout(grid, width, height, gutters);
      if (!fitted) break;
      view.signal("facetPositions", facetPositions(fitted))
        .signal("facetWidth", fitted.cellW).signal("facetHeight", fitted.cellH);
    }
    view.finalize();
    return null;
  } catch (error) {
    view.finalize();
    throw error;
  }
}
