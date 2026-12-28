// The only output is the PDF Blob requested by the student. The canvas is never
// added to the page, and the PDF contains no form fields or personal metadata.
const QuizCertificate = (() => {
  const width = 1485, height = 1050, middle = width / 2;
  const ink = '#20243e', indigo = '#5143bd', teal = '#06796f', gold = '#af7121';
  const sans = 'VZRoot, "Segoe UI", Arial, sans-serif';
  const serif = 'Georgia, "Times New Roman", serif';
  const turn = 2 * Math.PI;

  function star(g, x, y, size, color) {
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const t = i * turn / 8, r = i % 2 ? size * .29 : size;
      g.lineTo(x + r * Math.cos(t), y + r * Math.sin(t));
    }
    g.closePath();
    g.fillStyle = color;
    g.fill();
  }

  function rule(g, x1, x2, y) {
    g.beginPath();
    g.moveTo(x1, y);
    g.lineTo(x2, y);
    g.strokeStyle = '#c9a363';
    g.lineWidth = 1.3;
    g.stroke();
  }

  // Interlaced curves form a continuous engraved border along the four edges.
  function frame(g) {
    g.fillStyle = '#fffdf7';
    g.fillRect(0, 0, width, height);
    for (const [gap, line, color] of [[31, 3, ink], [38, 1, gold], [72, 1, gold], [79, 2, ink]]) {
      g.lineWidth = line;
      g.strokeStyle = color;
      g.strokeRect(gap, gap, width - gap * 2, height - gap * 2);
    }
    for (let edge = 0; edge < 4; edge++) {
      const length = (edge % 2 ? height : width) - 110;
      const periods = Math.round(length / 78);
      g.save();
      g.translate(edge === 1 || edge === 2 ? width - 55 : 55, edge > 1 ? height - 55 : 55);
      g.rotate(edge * turn / 4);
      g.lineWidth = .85;
      for (let j = 0; j < 17; j++) {
        g.beginPath();
        for (let x = 0; x <= length; x++) {
          const t = x / length * periods * turn;
          g.lineTo(x, Math.sin(t + j * Math.PI / 8) * (10 + 3 * Math.cos(t * 2)));
        }
        g.strokeStyle = j % 2 ? 'rgba(7,135,126,.64)' : 'rgba(81,67,189,.64)';
        g.stroke();
      }
      g.restore();
    }
    // Cover both adjoining ends of the weave, including the closing corner.
    for (const x of [55, width - 55]) for (const y of [55, height - 55]) {
      g.save();
      g.translate(x, y);
      g.fillStyle = ink;
      g.strokeStyle = '#e0ad53';
      g.lineWidth = 2;
      g.rotate(turn / 8);
      g.fillRect(-18, -18, 36, 36);
      g.strokeRect(-18, -18, 36, 36);
      g.rotate(-turn / 8);
      star(g, 0, 0, 15, '#fadc97');
      g.restore();
    }
  }

  function medal(g, x, y) {
    g.save();
    g.translate(x, y);
    const metal = g.createLinearGradient(-63, -63, 63, 68);
    ['#bf7b1a', '#ffdc83', '#f4ad30', '#ffe8ad', '#cd7c14'].forEach((c, i) => metal.addColorStop(i / 4, c));
    for (const side of [-1, 1]) {
      g.save();
      g.scale(side, 1);
      g.rotate(-.30);
      g.fillStyle = side < 0 ? indigo : teal;
      g.beginPath();
      g.moveTo(6, 40);
      g.lineTo(53, 40);
      g.lineTo(53, 131);
      g.lineTo(29, 116);
      g.lineTo(6, 131);
      g.closePath();
      g.fill();
      g.fillStyle = metal;
      g.fillRect(11, 80, 2.6, 43);
      g.fillRect(45, 80, 2.6, 43);
      g.restore();
    }
    g.beginPath();
    for (let i = 0; i < 80; i++) {
      const r = i % 2 ? 85 : 93;
      g.lineTo(Math.cos(i * turn / 80) * r, Math.sin(i * turn / 80) * r);
    }
    g.closePath();
    g.fillStyle = metal;
    g.fill();
    for (const [r, fill] of [[79, ink], [76, metal], [72, '#352f89']]) {
      g.beginPath();
      g.arc(0, 0, r, 0, turn);
      g.fillStyle = fill;
      g.fill();
    }
    for (const side of [-1, 1]) {
      g.save();
      g.scale(side, 1);
      g.strokeStyle = '#ffe49a';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(0, 0, 52, -.56, 1.68);
      g.stroke();
      g.fillStyle = metal;
      for (let i = 0; i < 7; i++) {
        g.save();
        g.rotate(1.38 - .27 * i);
        for (const k of [-1, 1]) {
          g.beginPath();
          g.ellipse(52 + k * 5, -5, 3.2, 8.6, k * .64, 0, turn);
          g.fill();
        }
        g.restore();
      }
      g.restore();
    }
    star(g, 0, -46, 11, '#ffe49a');
    for (const dx of [-22, 22]) star(g, dx, -40, 4, '#ffe49a');
    for (let i = 0; i < 3; i++) {
      g.fillStyle = ['#56d8bd', '#ffbd45', '#fffbdd'][i];
      const h = 21 + 13 * i;
      g.fillRect(-26 + i * 19, 21 - h, 14, h);
    }
    g.restore();
  }

  // Measure the actual fallback glyphs as well as Latin and Cyrillic. Long names
  // wrap at the most balanced word boundary. Never abbreviate or drop a surname.
  function recipient(g, name) {
    const limit = 1130;
    g.fillStyle = indigo;
    g.font = 'italic 78px ' + serif;
    const measure = s => g.measureText(s).width;
    let lines = [name];
    if (measure(name) > limit * 1.36) {
      let best = Infinity;
      for (let i = name.indexOf(' '); i >= 0; i = name.indexOf(' ', i + 1)) {
        const pair = [name.slice(0, i), name.slice(i + 1)];
        const widest = Math.max(...pair.map(measure));
        if (widest < best) {
          best = widest;
          lines = pair;
        }
      }
    }
    const size = Math.min(lines.length === 2 ? 56 : 78, 78 * limit / Math.max(...lines.map(measure)));
    g.font = 'italic ' + size + 'px ' + serif;
    lines.forEach((s, i) => g.fillText(s, middle, 555 + (i - (lines.length - 1) / 2) * size * 1.15, limit));
  }

  function draw(g, { lang, name, score, correct }) {
    const ru = lang === 'ru';
    const text = (value, x, y, font, color = ink) => {
      g.font = font;
      g.fillStyle = color;
      g.fillText(value, x, y);
    };
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    frame(g);
    text('vizdata', middle, 147, '900 42px VZGolos, ' + sans);
    for (const side of [-1, 1]) {
      rule(g, middle + side * 115, middle + side * 209, 147);
      star(g, middle + side * 221, 147, 7, gold);
    }
    text(ru ? 'Сертификат' : 'Certificate', middle, 252, 'bold 109px ' + serif);
    text(ru ? 'о прохождении теста по курсу' : 'of quiz completion', middle, 340, '29px ' + sans, teal);
    text(ru ? '«Визуализация данных для медиа»' : 'Data Visualization for Media', middle, 402, 'bold 43px ' + serif);
    rule(g, middle - 260, middle - 27, 462);
    rule(g, middle + 27, middle + 260, 462);
    star(g, middle, 462, 15, gold);
    recipient(g, name);
    medal(g, middle, 752);
    for (const side of [-1, 1]) {
      const x = middle + side * 347;
      const label = side < 0 ? (ru ? 'Баллы с учётом сложности' : 'Weighted score') :
        (ru ? 'Верные ответы' : 'Correct answers');
      const value = side < 0 ? score + (ru ? '\u202f%' : '%') : correct + (ru ? ' из 10' : ' of 10');
      text(value, x, 712, 'bold 56px ' + serif, teal);
      rule(g, x - 165, x + 165, 766);
      text(label, x, 801, 'bold 25px ' + sans);
    }
    const date = new Date().toLocaleDateString(ru ? 'ru-RU' : 'en-GB', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
    text(date, middle, 913, '24px ' + sans);
  }

  // Standard PDF image XObject. The single 300 dpi JPEG keeps the same layout
  // on every reader, including machines without the fonts used for the name.
  function pdf(jpeg, w, h) {
    const pageWidth = 841.89, pageHeight = 595.28;
    const content = 'q\n' + pageWidth + ' 0 0 ' + pageHeight + ' 0 0 cm\n/Cert Do\nQ\n';
    const pieces = [], offsets = [0];
    let length = 0;
    const add = chunk => {
      pieces.push(chunk);
      length += typeof chunk === 'string' ? chunk.length : chunk.size;
    };
    const object = (...chunks) => {
      offsets.push(length);
      add((offsets.length - 1) + ' 0 obj\n');
      chunks.forEach(add);
      add('\nendobj\n');
    };
    add('%PDF-1.4\n');
    object('<< /Type /Catalog /Pages 2 0 R >>');
    object('<< /Type /Pages /Count 1 /Kids [3 0 R] >>');
    object('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pageWidth + ' ' + pageHeight +
      '] /Resources << /XObject << /Cert 4 0 R >> >> /Contents 5 0 R >>');
    object('<< /Type /XObject /Subtype /Image /Width ' + w + ' /Height ' + h +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.size +
      ' >>\nstream\n', jpeg, '\nendstream');
    object('<< /Length ' + content.length + ' >>\nstream\n' + content + 'endstream');
    const xref = length;
    add('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n');
    for (const n of offsets.slice(1)) add(String(n).padStart(10, '0') + ' 00000 n \n');
    add('trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
    return new Blob(pieces, { type: 'application/pdf' });
  }

  async function create({ lang, name, score, correct }) {
    name = name.normalize('NFC').trim().replace(/\s+/g, ' ');
    if (!name || !Number.isInteger(score) || score < 0 || score > 100 ||
        !Number.isInteger(correct) || correct < 0 || correct > 10) {
      throw new TypeError('Invalid certificate details');
    }
    if (document.fonts) {
      await Promise.allSettled(['24px VZRoot', 'bold 25px VZRoot', '900 42px VZGolos']
        .map(font => document.fonts.load(font, 'Vizdata Медиа')));
    }
    const canvas = document.createElement('canvas');
    canvas.width = 3508;
    canvas.height = 2480;
    try {
      const g = canvas.getContext('2d', { alpha: false });
      g.scale(canvas.width / width, canvas.height / height);
      draw(g, { lang, name, score, correct });
      const jpeg = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .97));
      if (!jpeg || jpeg.type !== 'image/jpeg') throw new Error('Certificate rendering failed');
      return pdf(jpeg, canvas.width, canvas.height);
    } finally {
      canvas.width = canvas.height = 0;
    }
  }

  return { create };
})();
