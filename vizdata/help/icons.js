const paths = {
  trophy: 'M6 4h12v5a6 6 0 0 1-12 0zM6 6H2v1a5 5 0 0 0 5 5M18 6h4v1a5 5 0 0 1-5 5M12 15v4M8 21h8M9 19h6',
  star: 'm12 2.5 2.9 6.1 6.6.9-4.8 4.7 1.1 6.6-5.8-3.1-5.8 3.1 1.1-6.6-4.8-4.7 6.6-.9z',
  tick: 'm4 12 5 5L20 6',
  replay: 'M3 11a9 9 0 1 1 2.5 7M3 4v7h7',
  right: 'M4 12h16m-7-7 7 7-7 7',
  left: 'M20 12H4m7-7-7 7 7 7',
  external: 'M6 18 18 6M6 6h12v12',
  up: 'M12 20V4m-7 7 7-7 7 7',
  menu: 'M3 6h18M3 12h18M3 18h18',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  close: 'M6 6l12 12M6 18 18 6',
  plus: 'M4 12h16M12 4v16',
  search: 'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l5 5',
  columns: 'M4 20V11h3v9zM10.5 20V4h3v16zM17 20V8h3v12z',
  table: 'M4 3.5h16q1 0 1 1v15q0 1-1 1H4q-1 0-1-1v-15q0-1 1-1M3 9h18M3 14.75h18M9 9v11.5M15 9v11.5',
  compass: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M16.5 7.5 13.7 13.7 7.5 16.5 10.3 10.3z',
  sliders:
    'M2.5 5h4m5 0h10M2.5 12h11m5 0h3M2.5 19h4m5 0h10M11 5a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 1 1 4.5 0M18 12a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 1 1 4.5 0M11 19a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 1 1 4.5 0',
  book: 'M12 6Q8 2.8 2 4.5v14Q8 17 12 20q4-3 10-1.5v-14Q16 3 12 6v14',
  layers: 'M2 7.5 12 2l10 5.5L12 13zM2 12l10 5.5L22 12M2 16.5 12 22l10-5.5',
  pencil: 'm4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM14 5l5 5M4 15l5 5',
  download: 'M12 3v12M6 9l6 6 6-6M3 16v4h18v-4',
};
function icon(name) {
  return (
    '<svg class="vz-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="' +
    paths[name] +
    '"/></svg>'
  );
}
function mini(kind) {
  const teal = '#686865',
    green = '#bdbdb8',
    coral = '#91918c',
    ink = '#30302e';
  let marks = '';
  const rect = (x, y, w, h, c) =>
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx=".9" fill="' + c + '"/>';
  const circle = (x, y, r, c) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
  const line = (d, c = teal, w = 2.7) =>
    '<path d="' +
    d +
    '" fill="none" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-linejoin="round" stroke-linecap="round"/>';
  const bars = [24, 44, 33, 56, 74, 53];
  const hor = /^barh|H$/.test(kind);
  if (kind.startsWith('bar') || /bullet|lollipop|dumbbell/.test(kind)) {
    const h = hor ? 6 : 15;
    (hor ? [75, 64, 54, 46, 29, 19] : bars).forEach((n, i) => {
      const bar = (l, offset, t, s, c) =>
        hor
          ? rect(17 + offset, 13 + i * 13 + t, l * 1.61, s, c)
          : rect(16 + i * 23 + t, 86 - l - offset, s, l, c);
      const dot = (v, r, c) =>
        hor ? circle(17 + v * 1.61, 13 + i * 13 + h / 2, r, c) : circle(16 + i * 23 + h / 2, 86 - v, r, c);
      if (kind.startsWith('bullet'))
        marks +=
          bar(n, 0, 0, h, green) +
          bar(n * [0.7, 1.12, 0.75, 0.66, 0.76, 1.14][i], 0, h * 0.28, h * 0.44, ink);
      else if (/lollipop|dumbbell/.test(kind)) {
        const a = kind.startsWith('dumb') ? n * 0.36 : 0;
        marks += bar(n - a, a, h / 2 - 1, 2, green) + dot(n, 4.4, teal) + (a ? dot(a, 4.4, coral) : '');
      } else if (kind.endsWith('StackNorm') || kind.endsWith('Stack')) {
        const len = kind.endsWith('Norm') ? 70 : n;
        const b = len * [0.33, 0.66, 0.54, 0.44, 0.62, 0.21][i];
        marks += bar(b, 0, 0, h, teal) + bar(len - b, b, 0, h, green);
      } else if (kind === 'bar' || kind === 'barh')
        marks += bar(n, 0, 0, h * 0.46, teal) + bar(n * (i % 2 ? 0.7 : 1.08), 0, h * 0.55, h * 0.45, green);
      else marks += bar(n, 0, 0, h, (hor && i === 0) || (!hor && i === 4) ? ink : teal);
    });
  } else if (kind === 'line' || kind === 'area') {
    const a = [
      [12, 69],
      [36, 51],
      [56, 61],
      [80, 29],
      [102, 42],
      [127, 19],
      [148, 25],
    ];
    const path = 'M' + a.map((p) => p.join(' ')).join('L');
    if (kind === 'area')
      marks =
        '<path d="' +
        path +
        'L148 86H12Z" fill="' +
        green +
        '"/><path d="M12 84L36 70L56 77L80 52L102 67L127 50L148 42V86H12Z" fill="' +
        teal +
        '"/>';
    else marks = line(path) + a.map(([x, y], i) => circle(x, y, 4, i === 5 ? coral : teal)).join('');
  } else if (kind.startsWith('lineStep')) {
    marks = line(
      kind.endsWith('Before')
        ? 'M12 74V49H39V62H66V31H93V44H120V18H148'
        : 'M12 74H39V49H66V62H93V31H120V44H148V18'
    );
  } else if (kind === 'bubble' || kind === 'point') {
    const points = [
      [23, 67, 7],
      [50, 51, 13],
      [90, 27, 9],
      [81, 73, 6],
      [110, 56, 16],
      [139, 30, 10],
      [39, 24, 5],
      [135, 73, 4],
      [68, 35, 3],
    ];
    marks = points
      .map(([x, y, r], i) =>
        circle(x, y, kind === 'point' ? 4 : r, [teal, green, coral, ink, teal, green, teal, coral, ink][i])
      )
      .join('');
  } else if (kind === 'heatmap') {
    const tiles = [
      1, 2, 3, 1, 0, 2, 0, 3, 3, 2, 1, 1, 1, 2, 1, 2, 0, 3, 4, 3, 2, 0, 1, 1, 2, 3, 3, 4, 2, 1, 2, 0, 0, 1, 2,
      2, 1, 0, 3, 2, 1, 0, 1, 2, 3,
    ];
    marks = tiles
      .map((t, i) =>
        rect(
          13 + (i % 9) * 15,
          13 + 15 * Math.floor(i / 9),
          13,
          13,
          ['#f0f0ee', '#d9d9d6', '#b6b6b2', '#898986', '#464643'][t]
        )
      )
      .join('');
  } else if (kind === 'histogram') {
    marks = [5, 13, 21, 42, 53, 70, 64, 51, 28, 17, 11, 4]
      .map((n, i) => rect(14 + i * 11, 85 - n, 10, n, teal))
      .join('');
  }
  return '<svg viewBox="0 0 160 100" aria-hidden="true">' + marks + '</svg>';
}
Object.assign(paths, {
  house: 'M3.5 10 12 3l8.5 7V20a1 1 0 0 1-1 1h-5V14h-5v7h-5a1 1 0 0 1-1-1Z',
  chev: 'm9 6 6 6-6 6',
  four: 'M3.5 3.5h6.5V10H3.5zM14 3.5h6.5V10H14zM3.5 14H10v6.5H3.5zM14 14h6.5v6.5H14z',
  cap: 'M2 9 12 4l10 5-10 5zM6 11v6q6 4 12 0v-6M22 9v7',
  help: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14M12 17v.1',
  keys: 'M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15.5h8',
  hash: 'M10 3 6.5 21M17.5 3 14 21M4 8.5h17M3 15.5h17',
  manual:
    'M2.5 6.2Q7 4.5 12 7.2Q17 4.5 21.5 6.2V19Q17 17.3 12 20Q7 17.3 2.5 19ZM12 7.2V20M5.4 14.8v-2.4M7.3 14.8V9.6M9.2 15v-4M14.7 10.7q2.1-.85 4.3-.7M14.7 13.7q2.1-.85 4.3-.7',
  sheets:
    'M6 6V4q0-1 1-1h12q1 0 1 1v12q0 1-1 1h-2M4 7h11q1 0 1 1v12q0 1-1 1H4q-1 0-1-1V8q0-1 1-1M6 11h7M6 14h7M6 17h4',
});
