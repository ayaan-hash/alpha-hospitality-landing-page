// "Captain America's pay": 28.5 s vertical Short. Sticker-collage look in navy, crimson, cream and gold.
// Word times come from the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 28.5, FPS = 24, NAVY = '#13224d', DEEP = '#0b1533', CRIM = '#cf1f2e', CREAM = '#f7f0e0', GOLD = '#ffc52b', OFF = -2000;
const A = layer(), B = layer(), img = {}, stk = {};
const cb = { box: CREAM, color: DEEP }, nb = { box: DEEP, color: CREAM }, rb = { box: CRIM, color: CREAM }, gb = { box: GOLD, color: DEEP }, dk = { color: DEEP }, cr = { color: CREAM };

function pic(m, k, fx, fy, sx, sy, alpha = 1) { g.save(); g.globalAlpha *= alpha; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * k, sy - fy * k, m.width * k, m.height * k); g.restore(); }
function shade(y0, y1, a0, a1, c = '11,21,51') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
// Cut-out with a white sticker edge; pad keeps the edge outside the photo's own bounds.
const PAD = 24;
function sticker(m, edge = 13, color = CREAM) {
  const o = layer(m.width + 2 * PAD, m.height + 2 * PAD), s = layer(o.width, o.height), q = s.getContext('2d'), r = o.getContext('2d');
  q.drawImage(m, PAD, PAD); q.globalCompositeOperation = 'source-in'; q.fillStyle = color; q.fillRect(0, 0, s.width, s.height);
  for (let i = 0; i < 28; i++) r.drawImage(s, Math.cos(i * Math.PI / 14) * edge, Math.sin(i * Math.PI / 14) * edge);
  r.drawImage(m, PAD, PAD); return o;
}
// Sticker with image point (fx, fy) at (x, y); slides in from (dx, dy) at t0 and keeps a slow drift.
function stick(id, k, fx, fy, x, y, t, t0, { dx = 0, dy = 1300, rot = 0, drift = .008 } = {}) {
  const p = t0 == null ? 1 : out(prog(t, t0, .4)); if (!p) return; const u = t - (t0 ?? 0);
  g.save(); g.translate(x + dx * (1 - p), y + dy * (1 - p)); g.rotate(rot * (2 - p)); const z = k * (1 + u * drift); g.scale(z, z);
  g.shadowColor = 'rgba(5,10,30,.45)'; g.shadowBlur = 34; g.shadowOffsetX = 10; g.shadowOffsetY = 16; g.imageSmoothingQuality = 'high'; g.drawImage(stk[id], -fx - PAD, -fy - PAD); g.restore();
}
function rays(a, b, t, cy = 800) { // slow sunburst
  g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b; const n = 14, r = 1900;
  for (let i = 0; i < n; i++) { const q = (i + t * .06) * 2 * Math.PI / n; g.beginPath(); g.moveTo(540, cy); g.lineTo(540 + Math.cos(q) * r, cy + Math.sin(q) * r); g.lineTo(540 + Math.cos(q + Math.PI / n) * r, cy + Math.sin(q + Math.PI / n) * r); g.fill(); }
}
function halftone(c, y0, y1, t, down = 1) { // print dots growing towards one edge
  g.fillStyle = c; const s = 40; g.beginPath();
  for (let y = y0, j = 0; y < y1; y += s * .866, j++) { const v = (y - y0) / (y1 - y0), r = 19 * (down > 0 ? v : 1 - v); if (r < 1) continue; for (let x = (j % 2) * s / 2 - (t * 10) % s; x < W + s; x += s) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } }
  g.fill();
}
function fat(s, x, y, size, color = GOLD, edge = DEEP, w = .09, font = 'bold') { // number with a thick print outline
  g.save(); setFont(font, size); g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = size * w; g.strokeStyle = edge; g.strokeText(s, x + size * .02, y + size * .03); g.strokeText(s, x, y); g.fillStyle = color; g.fillText(s, x, y); g.restore();
}
function punch(t, t0, x, y, fn, rot = 0) { if (t < t0) return; const k = 1.25 - .25 * out(prog(t, t0, .28)); g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); fn(); g.restore(); }
function label(s, x, y, size, box = CREAM, color = DEEP, rot = 0, font = 'bold') { const w = measure(s, size, font); g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = box; g.fillRect(-w / 2 - size * .42, -size * 1.05, w + size * .84, size * 1.5); text(s, 0, 0, size, { font, color, align: 'center' }); g.restore(); }
function year(s, x, y, t, t0 = 0) { if (t >= t0) label(s, x, y, 36, DEEP, CREAM, -.03, 'mono'); }
function credit(s, color = CREAM) { text(s, 540, 1880, 23, { font: 'mono', align: 'center', alpha: .75, color }); }
function ticket(x, y, w, h, c, lines, rot = 0, ink = DEEP) {
  g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(5,10,30,.4)'; g.shadowBlur = 24; g.shadowOffsetY = 12; g.fillStyle = c; g.beginPath(); const r = h * .11;
  g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2); g.lineTo(w / 2, -r); g.arc(w / 2, 0, r, -Math.PI / 2, Math.PI / 2, true); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.lineTo(-w / 2, r); g.arc(-w / 2, 0, r, Math.PI / 2, -Math.PI / 2, true); g.fill();
  g.shadowColor = 'transparent'; g.strokeStyle = ink; g.globalAlpha = .45; g.lineWidth = 3; g.setLineDash([9, 9]); g.strokeRect(-w / 2 + 26, -h / 2 + 16, w - 52, h - 32); g.setLineDash([]); g.globalAlpha = 1;
  lines.forEach(([s, dy, size, font]) => text(s, 0, dy, size, { font: font || 'bold', align: 'center', color: ink })); g.restore();
}
// Replaces the kit's block wipe with diagonal paper strips.
function stairs(p) { // three bands sweep right to left; together they cover the frame at p = .5
  const w = 640, x0 = lerp(W + 320, -3 * w - 320, p);
  [CRIM, CREAM, '#22409a'].forEach((c, i) => { const x = x0 + i * w; g.fillStyle = c; g.beginPath(); g.moveTo(x - 300, H); g.lineTo(x + 300, 0); g.lineTo(x + w + 302, 0); g.lineTo(x + w - 298, H); g.fill(); });
}

const scenes = [
  [0, t => { // Captain America is back.   (first frame = thumbnail)
    rays(CRIM, '#b41525', t, 760); halftone('#8f0d1c', 1000, 1900, 0);
    const k = .865; stick('gage14', k * (1 + t * .008), 680, 660, 562, 790, 0, null);
    shade(1380, 1800, 0, .96); g.fillStyle = 'rgba(11,21,51,.96)'; g.fillRect(0, 1799, W, 121);
    line([['Captain', -1, { font: 'bold', ...cr }], ['America', -1, { font: 'bold', ...cr }], ['is', .89, gb], ['back', 1.11, gb]], 540, 250, 86, t, .3);
    fat('$40M?', 540, 1505, 338); if (t > .9) credit('Photo (2014): Gage Skidmore, CC BY-SA 2.0');
  }],
  [1.85, t => { // And he reportedly costs Marvel forty million dollars.
    rays(NAVY, '#1c3069', t, 700); halftone('#0b1533', 900, 1920, t);
    line([['And', 1.87], ['he', 2.0], ['reportedly', 2.08, { ...it, color: GOLD }]], 540, 290, 104, t); line([['costs', 2.66], ['Marvel', 3.09]], 540, 405, 104, t);
    if (t >= 3.53) { const v = Math.round(40 * out(prog(t, 3.53, .75))); punch(t, 3.53, 540, 730, () => fat(`$${v}M`, 0, 0, 350)); }
    stick('red24', .8, 600, 1471, 540, 1960, t, 1.85, { rot: 0 });
    if (t > 3.0) { label('Reported by Page Six, July 2026', 540, 1470, 46, CRIM, CREAM, -.02); } year('2024', 930, 1010, t, 2.2); credit('Photo (2024): Amy Martin Photography, CC BY-SA 4.0');
  }],
  [5.25, t => { // That's what Chris Evans is said to be getting,
    g.fillStyle = GOLD; g.fillRect(0, 0, W, H); halftone('#f3a90f', 0, 1920, t);
    line([["That's", 5.31, dk], ['what', 5.5, dk]], 540, 290, 104, t); punch(t, 5.71, 540, 555, () => text('Chris', 0, 0, 300, { font: 'bold', align: 'center', color: CRIM })); punch(t, 6.0, 540, 800, () => text('Evans', 0, 0, 300, { font: 'bold', align: 'center', color: CRIM }));
    stick('tiff25', .8, 540, 1430, 540, 1960, t, 5.25, { dx: 900, dy: 0 });
    line([['is', 6.47, nb], ['said', 6.57, nb], ['to', 6.88, nb], ['be', 6.96, nb], ['getting', 7.1, nb]], 540, 1500, 84, t, .36); year('2025', 890, 960, t, 5.7); credit('Photo (2025): Sara Komatsu, CC BY-SA 4.0');
  }],
  [7.75, t => { // for two Avengers movies.
    rays('#22409a', '#1b3482', t, 900); halftone(DEEP, 1100, 1920, t);
    line([['for', 7.8], ['two', 7.94, { ...gb, font: 'bold' }]], 540, 290, 110, t, .4); line([['Avengers', 8.2, { font: 'bold' }], ['movies', 8.72, { font: 'bold' }]], 540, 420, 110, t);
    stick('paris14', .93, 640, 640, 560, 1090, t, 7.75, { dy: 900 }); shade(1380, 1640, 0, 1); g.fillStyle = DEEP; g.fillRect(0, 1639, W, 281);
    const a = 1 - out(prog(t, 8.0, .35)), b = 1 - out(prog(t, 8.3, .35));
    ticket(285 - 700 * a, 1320, 480, 230, CREAM, [['Avengers:', -18, 50], ['Doomsday', 50, 66]], -.05); ticket(795 + 700 * b, 1340, 480, 230, GOLD, [['Avengers:', -18, 50], ['Secret Wars', 50, 66]], .04);
    if (t > 8.6) label('$40M total, reportedly', 540, 1515, 50, CRIM, CREAM); credit('Photo (2014): Elen Nivrae, CC BY 2.0');
  }],
  [9.75, t => { // Now guess his pay for the first Captain America.
    g.fillStyle = CREAM; g.fillRect(0, 0, W, H); halftone('#e6d9b8', 300, 1920, t);
    line([['Now', 9.81, dk], ['guess', 10.01, { ...it, color: CRIM }], ['his', 10.26, dk], ['pay', 10.38, dk]], 540, 290, 104, t); line([['for', 10.68, dk], ['the', 10.81, dk], ['first', 10.9, rb]], 540, 412, 104, t, .4); line([['Captain', 11.29, { font: 'bold', ...dk }], ['America', 11.7, { font: 'bold', ...dk }]], 540, 534, 104, t);
    for (let i = 0; i < 4; i++) { const on = Math.floor(t * 5) % 4 === i; text(i ? '?' : '$', 270 + i * 180, 705 - 20 * on, 165, { font: 'bold', align: 'center', color: on ? CRIM : NAVY }); }
    stick('sdcc11b', .93, 690, 1480, 545, 1930, t, 9.75, { dx: -1100, dy: 0 }); year('July 2011', 860, 1000, t, 10.2); credit('Photo (2011): Frederik Hermann, CC BY-SA 2.0');
  }],
  [12.75, t => { // Reportedly, three hundred thousand dollars.
    g.fillStyle = DEEP; g.fillRect(0, 0, W, H); const r = g.createRadialGradient(540, 900, 60, 540, 900, 900); r.addColorStop(0, '#2c4aa8'); r.addColorStop(1, 'rgba(11,21,51,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    line([['Reportedly,', 12.81, { ...it, color: GOLD }]], 540, 310, 130, t);
    const go = t >= 13.59, d = '300000', s = [...d].map((c, i) => t >= 13.59 + i * .08 ? c : String(Math.floor(hash(Math.floor(t * 18) * 7 + i) * 10))); const v = '$' + s.slice(0, 3).join('') + ',' + s.slice(3).join('');
    if (go) punch(t, 13.59, 540, 620, () => fat(v, 0, 0, 222)); else text('$???,???', 540, 620, 200, { font: 'bold', align: 'center', color: '#5b74bd' });
    line([['three', 13.59], ['hundred', 13.85], ['thousand', 14.21], ['dollars', 14.63]], 540, 750, 76, t);
    stick('pop11', 1.95, 265, 610, 540, 1960, t, 12.75, { drift: .012 }); shade(1620, 1850, 0, .97); g.fillStyle = 'rgba(11,21,51,.97)'; g.fillRect(0, 1849, W, 71);
    if (t > 13.4) label('Source: The Telegraph', 540, 1500, 48, CRIM, CREAM, .015); year('July 2011', 215, 1010, t, 13); credit('Photo (2011): Pop Culture Geek, CC BY 2.0');
  }],
  [15.75, t => { // That movie sold about three hundred and seventy million dollars in tickets.
    const u = t - 15.75; g.fillStyle = '#0a0506'; g.fillRect(0, 0, W, H); pic(img.seats, 1.52 + u * .025, 690, 640, 540, 1190); shade(0, 960, 1, 0, '10,5,6'); shade(1330, 1920, 0, 1, '10,5,6');
    g.save(); g.beginPath(); g.rect(0, 890, W, 490); g.clip(); if (t > 17.3) for (let i = 0; i < 9; i++) { const q = (t - 17.3 - i * .17) / 1.7; if (q > 0 && q < 1) ticket(130 + (i * 397) % 860, lerp(-150, 2100, q * q * .5 + q * .5), 210, 104, i % 2 ? GOLD : CRIM, [['TICKET', 14, 38]], (i % 3 - 1) * .35 + q * .5, i % 2 ? DEEP : CREAM); } g.restore();
    line([['That', 15.81], ['movie', 15.93], ['sold', 16.32], ['about', 16.71]], 540, 310, 100, t);
    if (t >= 16.99) punch(t, 16.99, 540, 660, () => fat(`$${Math.round(370 * out(prog(t, 16.99, 1.4)))}M`, 0, 0, 310, CREAM, CRIM));
    line([['in', 19.16, gb], ['tickets', 19.27, gb]], 540, 850, 120, t, .4);
    if (t > 17.0) { label('Worldwide ticket sales, not his pay', 540, 1450, 46, CREAM, DEEP); text('Captain America: The First Avenger, 2011', 540, 1535, 34, { font: 'mono', align: 'center' }); text('Source: Box Office Mojo', 540, 1585, 30, { font: 'mono', align: 'center', alpha: .85 }); } credit('Stock photo: Pexels');
  }],
  [20.25, t => { // So his new deal is reportedly more than a hundred times bigger.
    g.fillStyle = CRIM; g.fillRect(0, 0, W, H); halftone('#a81222', 0, 1920, t, -1); const big = t >= 22.02;
    if (!big) {
      line([['So', 20.31], ['his', 20.47], ['new', 20.63, gb], ['deal', 20.81, gb]], 540, 300, 108, t, .36); line([['is', 21.25], ['reportedly', 21.43, { ...it, color: GOLD }]], 540, 425, 108, t);
      stick('sdcc11b', .44, 690, 1480, 270, 1310, t, 20.25, { dx: -700, dy: 0 }); stick('red24', .78, 600, 1000, 765, 1310, t, 20.45, { dx: 900, dy: 0 });
      g.fillStyle = DEEP; g.fillRect(0, 1295, W, 625); text('One film, 2011', 260, 1380, 40, { font: 'mono', align: 'center' }); text('Two-film deal, 2026', 775, 1380, 40, { font: 'mono', align: 'center' }); text('$300K', 260, 1505, 110, { font: 'bold', align: 'center' }); text('$40M', 775, 1505, 130, { font: 'bold', align: 'center', color: GOLD }); text('Reported by The Telegraph and Page Six', 540, 1590, 32, { font: 'mono', align: 'center', alpha: .85 }); credit('Photos: Frederik Hermann, CC BY-SA 2.0; Amy Martin Photography, CC BY-SA 4.0');
    } else {
      const n = Math.max(1, Math.floor(133 * out(prog(t, 21.95, .95)))), c = 78; // 133 blocks of $300K = $40M
      for (let i = 0; i < n; i++) { const x = 72 + (i % 12) * c, y = 1310 - Math.floor(i / 12) * c; g.fillStyle = i ? (i + Math.floor(i / 12)) % 2 ? GOLD : '#f3a90f' : CREAM; g.fillRect(x + 3, y + 3, c - 6, c - 6); if (!i) text('$300K', x + c / 2, y + 48, 25, { font: 'bold', color: DEEP, align: 'center' }); }
      line([['more', 22.02], ['than', 22.4], ['a', 22.57]], 540, 310, 116, t); punch(t, 22.6, 540, 960, () => fat('100×', 0, 0, 400, CREAM, DEEP), -.05);
      line([['hundred', 22.6, nb], ['times', 23.1, nb], ['bigger', 23.52, gb]], 540, 1130, 92, t, .4);
      text('Each block = $300K', 540, 1450, 42, { font: 'mono', align: 'center' }); if (t > 22.7) label('Two films vs one. Per film: about 67×', 540, 1535, 42, DEEP, CREAM);
    }
  }],
  [24.25, t => { // Marvel hasn't confirmed it.
    const u = t - 24.25; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); pic(img.gage13, .98 + u * .02, 625, 560, 540, 1010); g.fillStyle = '#000'; g.fillRect(0, 0, W, 484); shade(484, 530, 1, 0, '0,0,0'); shade(1330, 1560, 0, 1, '11,21,51'); g.fillStyle = DEEP; g.fillRect(0, 1559, W, 361);
    line([['Marvel', 24.31, { font: 'bold' }], ["hasn't", 24.71, { ...it, color: GOLD }]], 540, 290, 116, t); line([['confirmed', 25.04], ['it', 25.55]], 540, 415, 116, t);
    punch(t, 24.75, 540, 1440, () => label('Reported, not confirmed by Marvel', 0, 0, 56, CRIM, CREAM), -.035); credit('Photo (2013): Gage Skidmore, CC BY-SA 3.0');
  }],
  [25.8, t => { // But would you say no?
    rays(GOLD, '#ffd45e', t, 1000); halftone('#f3a90f', 1000, 1920, t);
    line([['But', 25.89, dk], ['would', 26.04, dk], ['you', 26.2, rb]], 540, 300, 116, t, .38); punch(t, 26.31, 540, 575, () => text('say no?', 0, 0, 290, { font: 'bold', align: 'center', color: DEEP }));
    stick('paris14', .98, 640, 640, 560, 1290, t, 25.8, { dy: 1000 }); shade(1480, 1720, 0, 1); g.fillStyle = DEEP; g.fillRect(0, 1719, W, 201);
    punch(t, 26.9, 540, 1500, () => fat('$40M?', 0, 0, 260), -.03); if (t > 27.1) text('Reported by Page Six, not confirmed', 540, 1585, 34, { font: 'mono', align: 'center' }); credit('Photo (2014): Elen Nivrae, CC BY 2.0');
  }],
];
const enter = { 1.85: ['stairs', .3], 5.25: ['blocks', .22], 7.75: ['stairs', .4], 9.75: ['threshold', .3], 12.75: ['stairs', .4], 15.75: ['threshold', .3], 20.25: ['stairs', .4], 24.25: ['blocks', .22], 25.8: ['stairs', .3] };
const hits = [3.53, 13.59, 16.99, 22.6], bright = [0, 5.25, 9.75, 20.25, 25.8];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([get('seats', 'photos/seats.jpg'), get('gage13', 'photos/gage13.jpg'), ...['gage14', 'red24', 'tiff25', 'paris14', 'sdcc11b', 'pop11'].map(k => get(k, `photos/${k}.webp`))]);
  for (const k of ['gage14', 'red24', 'tiff25', 'paris14', 'sdcc11b', 'pop11']) stk[k] = sticker(img[k], k === 'pop11' ? 6 : 13);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
