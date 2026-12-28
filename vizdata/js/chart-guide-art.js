/* Бессловесные знаки для карточек выбора. У всех одна сетка и оптические поля.
 * Бруски и столбцы строятся по одним данным с перестановкой осей. */
function chartGuideArt(type, purpose = "", {compact = false} = {}){
  const ink = "currentColor", mid = "var(--guide-mid, #0f8c7d)", axis = "#60817e";
  const output = [];
  function mark(i, motion, draw){
    if (compact) return draw();
    output.push(`<g class="guide-${motion}" style="--i:${i}">`);
    draw();
    output.push("</g>");
  }
  // В маленьких знаках соседние заливки сходятся на границе пикселя без светлых швов.
  const snap = compact && !/^(lollipop|dumbbell)/.test(type) ? ' shape-rendering="crispEdges"' : "";
  const rect = (x, y, w, h, color) => output.push(
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"${snap}/>`);
  const dot = (x, y, r, color = ink) => output.push(
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`);
  const line = (d, color = axis, width = 2.5) => output.push(
    `<path d="${d}" stroke="${color}" stroke-width="${width}"/>`);
  const trace = (d, color = ink) => output.push(
    `<path class="guide-trace" pathLength="1" d="${d}" stroke="${color}" stroke-width="4"/>`);
  const horizontal = type.startsWith("barh") || type.endsWith("H");
  const base = () => {
    const inset = compact && !type.startsWith("line") ? 15 : 11;
    line(horizontal ? `M${inset} 8V88` : `M8 ${96-inset}H88`);
  };

  // Локальные координаты: c — центр категории, v — расстояние от начала шкалы.
  function series(values, draw, origin = 15){
    const pitch = 80 / values.length;
    values.forEach((value, i) => {
      const c = Math.round(8 + (i + .5) * pitch);
      const band = (w, a, b, color, offset = 0) => {
        const edge = c + offset - w/2;
        if (horizontal) rect(origin + a, edge, b - a, w, color);
        else rect(edge, 96 - origin - b, w, b - a, color);
      };
      const point = (v, color) => {
        if (horizontal) dot(origin + v, c, 6.5, color);
        else dot(c, 96 - origin - v, 6.5, color);
      };
      const grow = drawBand => mark(i, horizontal ? "across" : "up", drawBand);
      draw(value, {band, point, grow, i, c, origin});
    });
  }

  const simple = type === "barSimple" || type === "barhSimple";
  const lollipop = type.startsWith("lollipop");
  if (type === "histogram") {
    const heights = [12, 30, 58, 71, 49, 25, 11];
    const gap = compact ? 0 : 0.75;
    heights.forEach((h, i) => mark(i, "up", () => {
      rect(9.5 + i*11 + gap/2, 81-h, 11-gap, h, ink);
    }));
    base();
  } else if (simple || lollipop) {
    const split = !purpose || purpose === "all" || purpose === "deviation";
    const values = split ? [24, -17, 33, -32]
      : purpose === "rank" ? [68, 52, 36, 20]
      : purpose === "trend" ? [19, 42, 34, 66] : [30, 66, 44, 56];
    series(values, (v, {band, point, grow, i}) => {
      const color = v < 0 ? mid : ink;
      const stem = () => band(lollipop ? 3.5 : 13, Math.min(0,v), Math.max(0,v), color);
      if (v < 0) mark(i, horizontal ? "left" : "down", stem);
      else grow(stem);
      // Точка появляется у конца ножки, не растягиваясь вместе с ней.
      if (lollipop) mark(i+6, "pop", () => point(v, color));
    }, split ? 48 : 15);
    if (split) line(horizontal ? "M48 8V88" : "M8 48H88");
    else base();
  } else if (type === "bar" || type === "barh") {
    series([[36,57],[70,45],[28,51]], ([a,b], {band, grow}) => grow(() => {
      const gap = compact ? 0 : 1;
      band(10-gap, 0, a, ink, -5-gap/2);
      band(10-gap, 0, b, mid, 5+gap/2);
    }));
    base();
  } else if (type.includes("Stack")) {
    const normalized = type.endsWith("Norm");
    series([[18,49],[43,70],[31,46],[21,61]], ([part,total], {band, grow}) => grow(() => {
      const top = normalized ? 70 : total;
      const split = Math.round(top * part / total);
      const gap = compact ? 0 : 1;
      band(14, 0, split-gap, ink);
      band(14, split+gap, top, mid);
    }));
    base();
  } else if (type.startsWith("bullet")) {
    series([[55,35],[43,66],[70,54]], ([plan,actual], {band, grow, c, origin}) => grow(() => {
      if (compact) band(19, 0, plan, mid);
      else {
        // Вырез в широкой полосе оставляет фон карточки видимым вокруг узкой.
        const cut = Math.min(plan, actual + 1.5);
        const transform = horizontal ? `translate(${origin} ${c})` : `translate(${c} ${96-origin}) rotate(-90)`;
        output.push(`<path transform="${transform}" d="M0 -9.5H${plan}V9.5H0V4.5H${cut}V-4.5H0Z" fill="${mid}"/>`);
      }
      band(6, 0, actual, ink);
    }));
    base();
  } else if (type.startsWith("dumbbell")) {
    series([[2,45],[24,66],[56,16],[9,36]], ([a,b], {band, point, i}) => {
      mark(i, "pop", () => {
        band(3.5, Math.min(a,b), Math.max(a,b), axis);
        point(a, mid);
        point(b, ink);
      });
    });
  } else if (type.startsWith("line")) {
    const trend = type === "line";
    const values = purpose === "cycles" ? [68,26,56,15,60] : trend ? [68,36,50,16] : [67,32,51,15];
    const points = values.map((y,i) => [12 + i*72/(values.length-1),y]);
    const d = points.map(([x,y],i) => !i ? `M${x} ${y}` : trend ? `L${x} ${y}`
      : type === "lineStepAfter" ? `H${x}V${y}` : `V${y}H${x}`).join("");
    base();
    trace(d);
    points.forEach(([x,y],i) => mark(i*3, "pop", () => dot(x,y,5)));
  } else if (type === "area") {
    mark(0, "up", () => {
      const bottom = compact ? "V81H10" : "V29L59 58 35 43 10 64";
      output.push(`<path d="M10 49 35 19 59 34 86 10${bottom}Z" fill="${mid}"/>`);
      output.push(`<path d="M10 67 35 46 59 61 86 32V81H10Z" fill="${ink}"/>`);
    });
    base();
  } else if (type === "point" || type === "bubble") {
    line("M10 8V86H88");
    const points = type === "point"
      ? [[22,69],[27,47],[38,60],[46,38],[57,50],[62,25],[75,35],[81,14]]
      : [[25,69,7],[34,38,12],[55,59,15],[61,17,7],[78,34,9]];
    points.forEach(([x,y,r],i) => mark(i, "pop", () => dot(x,y,r || 5, r && i%2 ? mid : ink)));
  } else if (type === "heatmap") {
    const rows = purpose === "cycles" ? ["1020","0121","1021","0120"]
      : purpose === "pattern" ? ["0100","1220","0221","0010"] : ["0120","1201","2012","0120"];
    rows.forEach((row,i) => [...row].forEach((v,j) => mark(i+j, "pop", () => {
      const x = 10 + j*20, y = 10 + i*20;
      if (compact) rect(x-2, y-2, 20, 20, ["#93c6bf",mid,ink][v]);
      else if (v === "0") output.push(`<rect x="${x+1}" y="${y+1}" width="14" height="14" fill="#d4eae5" stroke="${axis}" stroke-width="2"/>`);
      else rect(x, y, 16, 16, v === "1" ? mid : ink);
    })));
  } else throw new Error("Unknown chart preview: " + type);
  return `<svg viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false">${output.join("")}</svg>`;
}
