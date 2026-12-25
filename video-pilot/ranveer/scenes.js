// "Two movies": 28.5 s vertical Short. Look: two-colour print. Cobalt is film 1, tangerine is film 2,
// on cream paper with halftone dots and cinema tickets. Word times come from words.json.
const DUR = 28.5, FPS = 24, COB = '#2036e8', DCOB = '#1322a0', TAN = '#ff5a1f', DTAN = '#d13c06', CREAM = '#fbf0dc', NAVY = '#0c0f33', YEL = '#ffd426';
const A = layer(), B = layer(), img = {}; let L = [];

// The fonts have no rupee sign, so it is drawn to match Inter's weight (same drawing as srk/scenes.js).
const text0 = text, measure0 = measure, RW = .6;
function rupee(x, y, s, color) {
  const h = s * .727, w = s * .105, l = x + s * .055, r = x + s * .545; g.save(); g.strokeStyle = color; g.lineWidth = w; g.beginPath();
  g.moveTo(l, y - h + w / 2); g.lineTo(r, y - h + w / 2); g.moveTo(l, y - h * .7); g.lineTo(r, y - h * .7);
  g.moveTo(l, y - h + w / 2); g.lineTo(l + s * .15, y - h + w / 2); g.bezierCurveTo(l + s * .43, y - h + w / 2, l + s * .43, y - h * .41, l + s * .15, y - h * .41); g.lineTo(l + s * .015, y - h * .41); g.lineTo(l + s * .40, y - s * .01); g.stroke(); g.restore();
}
measure = (s, size, font = 'sans') => { const p = s.split('₹'); return p.reduce((a, q) => a + (q ? measure0(q, size, font) : 0), 0) + (p.length - 1) * RW * size; };
text = (s, x, y, size, o = {}) => {
  if (!s.includes('₹')) return text0(s, x, y, size, o);
  const w = measure(s, size, o.font); let cx = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x; g.save(); g.globalAlpha *= o.alpha ?? 1;
  s.split('₹').forEach((p, i) => { if (i) { rupee(cx, y, size, o.color || PAPER); cx += RW * size; } if (p) { text0(p, cx, y, size, { ...o, align: 'left', alpha: 1 }); cx += measure0(p, size, o.font); } }); g.restore();
};

const at = (l, i) => L[l].words[i][1];
function put(m, s, fx, fy, sx, sy, sh) { g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; if (sh) { g.shadowColor = sh; g.shadowOffsetX = 18; g.shadowOffsetY = 18; } g.drawImage(m, sx - fx * s, sy - fy * s, m.width * s, m.height * s); g.restore(); }
// Halftone dots that grow from edge y0 to edge y1.
function half(col, y0, y1, max = 24, step = 45, x0 = 0, x1 = W) {
  g.fillStyle = col; g.beginPath(); const n = Math.abs(y1 - y0) / (step / 2), dir = Math.sign(y1 - y0);
  for (let j = 0; j <= n; j++) for (let x = x0 + (j % 2 ? step / 2 : 0); x <= x1 + step; x += step) { const r = max * j / n, y = y0 + dir * j * step / 2; if (r > 1) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } } g.fill();
}
function big(s, x, y, size, o = {}) { const d = o.d ?? size * .035; text(s, x + d, y + d, size, { font: 'bold', align: 'center', ...o, color: o.sh || NAVY }); text(s, x, y, size, { font: 'bold', align: 'center', color: CREAM, ...o }); }
const fit = (s, w, size, font = 'bold') => Math.min(size, size * w / measure(s, size, font));
function pop(t, t0, x, y, fn, from = 1.25, rot = 0) { if (t < t0) return; const p = out(prog(t, t0, .28)), k = from + (1 - from) * p; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); fn(); g.restore(); }
function note(s, y = 1535, o = {}) { text(s, 540, y, 31, { font: 'mono', align: 'center', color: CREAM, ...o }); }
function photo(s, o = {}) { text('Photo: ' + s, 540, 1840, 24, { font: 'mono', align: 'center', color: CREAM, alpha: .75, ...o }); }
function ticketPath(x, y, w, h, r = 26) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w, y + h / 2 - r); g.arc(x + w, y + h / 2, r, -Math.PI / 2, Math.PI / 2, true); g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.lineTo(x, y + h / 2 + r); g.arc(x, y + h / 2, r, Math.PI / 2, -Math.PI / 2, true); g.closePath(); }
// Captions: one ticket strip per phrase; each word appears as it is spoken. chunks: [[text, word index], ...]
function cap(t, l, chunks, o = {}) {
  let k = -1; chunks.forEach((c, i) => { if (t >= at(l, c[0][1])) k = i; }); if (k < 0) return;
  const c = chunks[k], size = o.size || 74, gap = size * .3, w = c.reduce((a, [s]) => a + measure(s, size, 'bold'), gap * (c.length - 1)), bw = w + 120, y = o.y || 1440, t0 = at(l, c[0][1]), sq = .9 + .1 * out(prog(t, t0, .15));
  g.save(); g.translate(540, y - 27); g.scale(sq, sq); g.translate(-540, -y + 27); ticketPath(540 - bw / 2 + 10, y - 84 + 10, bw, 118, 20); g.fillStyle = o.sh || NAVY; g.fill(); ticketPath(540 - bw / 2, y - 84, bw, 118, 20); g.fillStyle = o.bg || CREAM; g.fill();
  let x = 540 - w / 2; c.forEach(([s, i, col]) => { const a = at(l, i); if (t >= a) text(s, x, y - 12 * (1 - prog(t, a, .08)) * 1, size, { font: 'bold', color: col || NAVY }); x += measure(s, size, 'bold') + gap; }); g.restore();
}
function split(top, bot, y0, a = COB, da = DCOB, b = TAN, db = DTAN) { // cobalt and tangerine halves, dots growing towards the top
  fill(a); half(da, y0, -100, 23, 48); g.save(); g.beginPath(); g.moveTo(top, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(bot, H); g.clip(); fill(b); half(db, y0, -100, 23, 48); g.restore();
}
function floor(y0, y1, col) { const c = hex(col).join(), r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},0)`); r.addColorStop(1, `rgba(${c},1)`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0 + 1); g.fillStyle = col; g.fillRect(0, y1, W, H - y1); }
function ticket(x, y, w, h, col, dark, n, l1, l2, m, s, fx, fy) { // a big cinema ticket with a photo stub, centred on x, y
  g.save(); g.translate(x - w / 2, y - h / 2); g.save(); g.translate(16, 16); ticketPath(0, 0, w, h, 34); g.fillStyle = NAVY; g.fill(); g.restore(); ticketPath(0, 0, w, h, 34); g.fillStyle = col; g.fill(); g.save(); g.clip(); half(dark, 0, h, 12, 26, 0, w);
  g.fillStyle = CREAM; g.fillRect(0, 0, 300, h); g.beginPath(); g.rect(0, 0, 300, h); g.clip(); half(col, 0, h, 14, 30, 0, 300); put(m, s, fx, fy, 160, 150); g.restore();
  g.fillStyle = CREAM; for (let i = 0; i < h / 26; i++) g.fillRect(302, 8 + i * 26, 6, 14);
  text(n, w - 70, h - 42, 190, { font: 'bold', align: 'right', color: YEL }); text(l1, 345, 118, fit(l1, w - 400, 90), { font: 'bold', color: CREAM }); text(l2, 345, 180, 44, { font: 'bold', color: CREAM }); g.restore();
}
function roll(x, y0, len, w, col, dark, unit) { // strip of tickets hanging down from y0
  g.save(); g.beginPath(); g.rect(x - w / 2 - 20, y0, w + 40, len); g.clip(); g.fillStyle = NAVY; g.fillRect(x - w / 2 + 14, y0, w, len); g.fillStyle = col; g.fillRect(x - w / 2, y0, w, len); g.strokeStyle = CREAM; g.lineWidth = 4; g.setLineDash([10, 8]);
  for (let y = y0 + unit; y < y0 + len; y += unit) { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.stroke(); } g.setLineDash([]);
  g.fillStyle = dark; for (let y = y0; y < y0 + len; y += unit) { g.fillRect(x - w / 2 + 18, y + unit * .28, 14, unit * .44); g.fillRect(x + w / 2 - 32, y + unit * .28, 14, unit * .44); } g.restore();
}

const scenes = [
  [0, t => { // Two movies. 3,200 crore rupees.      The 0:00 frame is the thumbnail.
    const h = Math.max(0, t - .85); t < at(0, 6) ? split(700, 380, 950) : split(380, 700, 950, TAN, DTAN, COB, DCOB);
    const z = .93 + h * .018; put(img.ff, z, 1055, 430, 545, 600, 'rgba(12,15,51,.55)'); floor(1010, 1420, NAVY);
    const k = 1 + .07 * (t >= at(0, 2) ? 1 - prog(t, at(0, 2), .3) : 0), q = 1 + .1 * (t >= at(0, 6) ? 1 - prog(t, at(0, 6), .3) : 0);
    g.save(); g.translate(540, 1160); g.scale(k, k); big('₹3,200', 0, 50, 300, { color: YEL, sh: DTAN, d: 9 }); g.restore(); g.save(); g.translate(540, 1370); g.scale(q, q); big('CRORE', 0, 55, 220, { sh: COB, d: 8 }); g.restore();
    g.save(); g.translate(172, 850); g.rotate(-.1); ticketPath(-138 + 9, -92 + 9, 276, 184, 22); g.fillStyle = NAVY; g.fill(); ticketPath(-138, -92, 276, 184, 22); g.fillStyle = CREAM; g.fill(); text('2', 0, 12, 118, { font: 'bold', align: 'center', color: TAN }); text('MOVIES', 0, 70, 52, { font: 'bold', align: 'center', color: COB }); g.restore();
    cap(t, 0, [[['3,200', 2], ['crore', 6, TAN], ['rupees', 7]]], { y: 1530, size: 66 }); if (t > 1) note('Worldwide ticket sales. 1 crore = 10 million', 1620, { alpha: prog(t, 1, .2) });
    photo('Bollywood Hungama, CC BY 3.0', { alpha: .6 });
  }],
  [3.5, t => { // That's what Ranveer Singh's Dhurandhar films made in theaters, worldwide.
    const u = t - 3.5, m = at(1, 4) - .06;
    if (t < m) { fill(YEL); half('#ffb400', 300, 1500, 30, 54); const n = out(prog(t, at(1, 2) - .3, .3)); text('RANVEER', 540 - 1100 * (1 - n), 385, fit('RANVEER', 1000, 400), { font: 'bold', align: 'center', color: COB }); text('SINGH', 540 + 1100 * (1 - n), 640, fit('SINGH', 1000, 330), { font: 'bold', align: 'center', color: TAN });
      put(img.launch, 1.32 + u * .03, 455, 330, 560, 905, 'rgba(12,15,51,.35)'); floor(1330, 1560, NAVY); cap(t, 1, [[["That's", 0], ['what', 1]], [['Ranveer', 2], ["Singh's", 3, TAN]]]); note("At the Dhurandhar trailer launch, 2025", 1535); photo('Bollywood Hungama, CC BY 3.0'); return; }
    fill(CREAM); half('#f3dcb4', 1900, -100, 25, 50); const a = out(prog(t, m, .35)), b = out(prog(t, m + .3, .35));
    g.save(); g.translate(540 - 1200 * (1 - a), 480); g.rotate(-.03 + u * .003); ticket(0, 0, 940, 380, COB, DCOB, '1', 'Dhurandhar', 'December 2025', img.launch, .62, 455, 330); g.restore();
    g.save(); g.translate(540 + 1200 * (1 - b), 930); g.rotate(.03 - u * .003); ticket(0, 0, 940, 380, TAN, DTAN, '2', 'Dhurandhar:', 'The Revenge, March 2026', img.rocky, .36, 560, 420); g.restore();
    pop(t, at(1, 7) + .1, 540, 1265, () => { g.fillStyle = NAVY; g.fillRect(-430, -72, 860, 132); text('TICKET SALES', 0, -14, 62, { font: 'bold', align: 'center', color: YEL }); text('not his pay, not profit', 0, 42, 44, { font: 'bold', align: 'center', color: CREAM }); }, 1.4, -.02);
    cap(t, 1, [[['Dhurandhar', 4], ['films', 6], ['made', 7]], [['in', 8], ['theaters', 9]], [['worldwide', 10, TAN]]], { bg: YEL }); photo('Bollywood Hungama, CC BY 3.0', { color: NAVY });
  }],
  [8, t => { // In dollars, that's about $340 million.
    const u = t - 8; fill(NAVY); put(img.arms, 1.3 + u * .02, 545, 640, 540, 690); floor(880, 1300, NAVY); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(255,212,38,.28)'; g.fillRect(0, 0, W, H); g.restore(); half(COB, 1150, 1920, 27, 48);
    if (t >= at(2, 4)) { const s = t < at(2, 7) ? '$300' : '$340'; pop(t, at(2, 4), 540, 1130, () => big(s, 0, 30, 390, { color: YEL, sh: DTAN, d: 12 })); }
    if (t >= at(2, 8)) pop(t, at(2, 8), 540, 1300, () => big('MILLION', 0, 40, 170, { sh: COB, d: 8 }));
    if (t < at(2, 4)) cap(t, 2, [[['In', 0], ['dollars,', 1]], [["that's", 2], ['about', 3]]], { y: 1200, size: 96 });
    else cap(t, 2, [[['340', 4], ['million', 8, TAN]]], { y: 1470 }); note('₹3,203 crore at about ₹93 to the dollar', 1560); photo('Erik Drost, CC BY 2.0 (NBA event, 2022)');
  }],
  [11.5, t => { // The first one made about 1,350 crore.
    const u = t - 11.5; fill(COB); half(DCOB, 200, 1500, 32, 58); const p = out(prog(t, 11.5, .35)); text('1', 300, 1010 + 500 * (1 - p), 1080, { font: 'bold', align: 'center', color: '#4a60ff' });
    text('Dhurandhar', 540, 330, fit('Dhurandhar', 940, 190), { font: 'bold', align: 'center' }); text('December 2025', 540, 410, 56, { font: 'bold', align: 'center', color: YEL });
    put(img.y23, 1.02 + u * .015, 470, 300, 620 + 700 * (1 - out(prog(t, 11.55, .4))), 720, 'rgba(12,15,51,.45)'); floor(1090, 1330, DCOB);
    pop(t, at(3, 5), 540, 1200, () => big(t < at(3, 8) ? '₹1,300' : '₹1,350', 0, 60, 325, { color: YEL, d: 10 })); if (t >= at(3, 5)) note('Worldwide gross. Bollywood Hungama', 1535);
    if (t < at(3, 5)) cap(t, 3, [[['The', 0], ['first', 1, COB], ['one', 2]], [['made', 3], ['about', 4]]]); else cap(t, 3, [[['1,350', 5], ['crore', 9, COB]]]); photo('Bollywood Hungama, CC BY 3.0');
  }],
  [15, t => { // Then the sequel came out, and made even more. Over 1,850.
    const u = t - 15, m = at(4, 6) - .06;
    if (t < m) { fill(TAN); half(DTAN, 200, 1500, 32, 58); const p = out(prog(t, 15, .35)); text('2', 800, 1010 + 500 * (1 - p), 1080, { font: 'bold', align: 'center', color: '#ff8a55' });
      text('The Revenge', 540, 330, fit('The Revenge', 940, 190), { font: 'bold', align: 'center' }); text('Dhurandhar sequel, March 2026', 540, 410, 56, { font: 'bold', align: 'center', color: NAVY });
      put(img.rocky, 1.02 + u * .02, 560, 420, 430 - 700 * (1 - out(prog(t, 15.05, .4))), 870, 'rgba(12,15,51,.4)'); floor(1330, 1560, DTAN); cap(t, 4, [[['Then', 0], ['the', 1], ['sequel', 2, TAN]], [['came', 3], ['out', 4]]]); photo('Bollywood Hungama, CC BY 3.0'); return; }
    fill(CREAM); half('#f3dcb4', 1900, -100, 25, 50); const un = 45, l1 = 13.51 * un * out(prog(t, m, .45)), l2 = 18.52 * un * (.55 * out(prog(t, m, .45)) + .45 * inout(prog(t, at(4, 8) - .25, .7))), y0 = 270;
    roll(285, y0, l1, 400, COB, DCOB, un); roll(795, y0, l2, 400, TAN, DTAN, un); g.fillStyle = NAVY; g.fillRect(50, y0 - 24, 980, 26);
    if (l1 > 280) text('1', 285, y0 + 260, 240, { font: 'bold', align: 'center' }); if (l2 > 280) text('2', 795, y0 + 260, 240, { font: 'bold', align: 'center' });
    text('₹1,350', 285, y0 + l1 + 120, 126, { font: 'bold', align: 'center', color: COB }); text('crore', 285, y0 + l1 + 185, 60, { font: 'bold', align: 'center', color: COB });
    pop(t, at(4, 9), 795, y0 + l2 + 100, () => { text('₹1,850', 0, 34, 146, { font: 'bold', align: 'center', color: TAN }); text('crore', 0, 98, 64, { font: 'bold', align: 'center', color: TAN }); });
    text('1 ticket = ₹100 crore', 285, 1215, 38, { font: 'bold', align: 'center', color: NAVY });
    if (t < at(4, 9)) cap(t, 4, [[['and', 5], ['made', 6], ['even', 7], ['more', 8, TAN]]], { bg: YEL }); else cap(t, 4, [[['over', 9], ['1,850', 10, TAN]]], { bg: YEL }); note('Worldwide gross. Bollywood Hungama', 1535, { color: NAVY });
  }],
  [19.75, t => { // It's reported to be the first Indian film series ever to pass 3,000 crore.
    const u = t - 19.75, m = at(5, 9) - .06;
    if (t < m) { fill(NAVY); put(img.shot, 1.02 + u * .015, 630, 1000, 590, 760); floor(980, 1330, NAVY); const r = g.createLinearGradient(0, 0, 0, 520); r.addColorStop(0, 'rgba(12,15,51,.9)'); r.addColorStop(1, 'rgba(12,15,51,0)'); g.fillStyle = r; g.fillRect(0, 0, W, 520);
      pop(t, at(5, 5), 540, 1180, () => big('FIRST', 0, 60, 330, { color: YEL, sh: TAN, d: 11 })); cap(t, 5, [[["It's", 0], ['reported', 1, TAN]], [['to', 2], ['be', 3], ['the', 4], ['first', 5, TAN]], [['Indian', 6], ['film', 7], ['series', 8]]]); note('As reported in April 2026', 1535); photo('Erik Drost, CC BY 2.0 (NBA event, 2022)'); return; }
    fill(COB); half(DCOB, 200, 1500, 32, 58); const base = 1290, px = .29, p = inout(prog(t, m, .95)), tot = 3203 * p, a = Math.min(tot, 1351), b = Math.max(0, tot - 1351), over = tot > 3000, X = 285, ly = base - 3000 * px;
    put(img.mens, 1.02 + (t - m) * .02, 545, 260, 800, 830, 'rgba(12,15,51,.45)');
    g.save(); g.fillStyle = NAVY; g.fillRect(X - 186, base - tot * px + 14, 400, tot * px); g.fillStyle = CREAM; g.fillRect(X - 206, base - tot * px - 6, 412, tot * px + 6); g.restore(); roll(X, base - a * px, a * px, 400, '#4a60ff', DCOB, 29); if (b) roll(X, base - tot * px, b * px, 400, TAN, DTAN, 29);
    if (p > .35) text('1', X, base - 110, 230, { font: 'bold', align: 'center' }); if (p > .8) text('2', X, base - 1351 * px - 190, 230, { font: 'bold', align: 'center' });
    floor(1290, 1310, NAVY); g.fillStyle = over ? YEL : CREAM; g.fillRect(40, ly - 5, 1000, 10); text('₹3,000 crore', 1010, ly - 34, 84, { font: 'bold', align: 'right', color: over ? YEL : CREAM });
    cap(t, 5, [[['ever', 9], ['to', 10], ['pass', 11]], [['3,000', 12], ['crore', 14, TAN]]]); note('₹3,203 crore in all. Bollywood Hungama totals', 1535); photo('Bollywood Hungama, CC BY 3.0');
  }],
  [25, t => { // So which one was better? One, or two?
    const u = t - 25, one = t >= at(6, 5), two = t >= at(6, 7); split(640, 440, 1500);
    const k = out(prog(t, 25, .4));
    g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(640, 0); g.lineTo(440, H); g.lineTo(0, H); g.clip(); put(img.y23, .98 + u * .01, 470, 300, 275 - 700 * (1 - k), 780, 'rgba(12,15,51,.4)'); g.restore();
    g.save(); g.beginPath(); g.moveTo(640, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(440, H); g.clip(); put(img.launch, 1.22 + u * .012, 455, 300, 815 + 700 * (1 - k), 780, 'rgba(12,15,51,.4)'); g.restore();
    g.strokeStyle = CREAM; g.lineWidth = 12; g.beginPath(); g.moveTo(640, 0); g.lineTo(440, H); g.stroke(); floor(1120, 1420, NAVY);
    text('Which was', 540, 330, 150, { font: 'bold', align: 'center' }); text('better?', 540, 480, 170, { font: 'bold', align: 'center', color: YEL });
    [['1', 290, COB, one], ['2', 790, TAN, two]].forEach(([n, x, col, on], i) => { const s = on ? 1.12 - .12 * prog(t, at(6, i ? 7 : 5), .3) : .92; g.save(); g.translate(x, 1230); g.scale(s, s); g.save(); g.translate(12, 12); ticketPath(-180, -130, 360, 260, 30); g.fillStyle = 'rgba(0,0,0,.6)'; g.fill(); g.restore(); ticketPath(-180, -130, 360, 260, 30); g.fillStyle = on ? YEL : CREAM; g.fill(); text(n, 0, 82, 230, { font: 'bold', align: 'center', color: col }); g.restore(); });
    cap(t, 6, [[['So', 0], ['which', 1], ['one', 2]], [['was', 3], ['better?', 4, TAN]], [['One,', 5, COB], ['or', 6], ['two?', 7, TAN]]], { y: 1490 }); photo('Bollywood Hungama, CC BY 3.0');
  }],
];
const cuts = { 3.5: 'slash', 8: 'dots', 11.5: 'slash', 15: 'tear', 19.75: 'dots', 25: 'tear' };
render = t => {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--; const [t0, fn] = scenes[i], kind = cuts[t0], p = prog(t + .04, t0, .36); g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && p < 1) {
    drawTo(A, () => scenes[i - 1][1](t)); drawTo(B, () => fn(t));
    if (kind === 'tear') { // the old frame rips down a zigzag and the halves slide away
      g.drawImage(B, 0, 0); for (const s of [-1, 1]) { g.save(); g.translate(s * 640 * inout(p), 0); g.rotate(s * .08 * p); g.beginPath(); g.moveTo(s < 0 ? -200 : W + 200, -100); for (let y = -100, n = 0; y <= H + 100; y += 48, n++) g.lineTo(540 + (n % 2 ? 24 : -24), y); g.lineTo(s < 0 ? -200 : W + 200, H + 100); g.closePath(); g.save(); g.clip(); g.drawImage(A, 0, 0); g.restore(); g.strokeStyle = CREAM; g.lineWidth = 10; g.stroke(); g.restore(); }
    } else { g.drawImage(A, 0, 0); g.save(); g.beginPath();
      if (kind === 'slash') { const x = -500 + 2200 * out(p); g.moveTo(-600, 0); g.lineTo(x, 0); g.lineTo(x - 500, H); g.lineTo(-600, H); g.closePath(); g.clip(); g.drawImage(B, 0, 0); g.restore(); [[TAN, 0], [YEL, 70], [CREAM, 140]].forEach(([c, d]) => { g.fillStyle = c; g.beginPath(); g.moveTo(x + d, 0); g.lineTo(x + d + 70, 0); g.lineTo(x + d - 430, H); g.lineTo(x + d - 500, H); g.fill(); }); }
      else { for (let y = 0, j = 0; y <= H + 60; y += 60, j++) for (let x = j % 2 ? 60 : 0; x <= W + 60; x += 120) { const r = 95 * clamp(p * 1.7 - .7 * (1 - y / H)); if (r > 0) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } } g.clip(); g.drawImage(B, 0, 0); g.restore(); } }
  } else fn(t);
  finish(t, .12);
};

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '500 20px Mono'].map(f => document.fonts.load(f)));
  L = (await (await fetch('words.json')).json()).lines;
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['ff', 'launch', 'rocky', 'y23', 'mens'].map(k => get(k, `photos/${k}.webp`)), get('arms', 'photos/arms.jpg'), get('shot', 'photos/shot.jpg')]);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
