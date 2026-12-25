// "Two months, twenty million": 30 s vertical Short. Flat paint colours, splat wipes, skin-textured type.
// Cuts sit on a 120 BPM grid, words on the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 30, FPS = 24, HOT = '#ff2d78', SUN = '#ffd21f', LIME = '#a8e61d', AQUA = '#12c9b8', GRAPE = '#43189a', DEEP = '#170a3a', CREAM = '#fff6e0';
const A = layer(), B = layer(), img = {}, C = {}, OFF = -3000;
const ib = { box: INK, font: 'bold' }, pb = { box: PAPER, color: INK, font: 'bold' }, yb = { box: SUN, color: INK, font: 'bold' }, k1 = { color: INK, font: 'bold' }, w1 = { font: 'bold' };

function fit(s, w, font = 'bold') { return 100 * w / measure(s, 100, font); }
function big(s, x, y, size, color, edge = INK, lw = .07, dx = .035) { // poster type: thick outline and a hard drop
  g.save(); setFont('bold', size); g.textAlign = 'center'; g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = edge; g.lineWidth = size * lw * 2;
  g.strokeText(s, x + size * dx, y + size * dx); g.fillText(s, x + size * dx, y + size * dx); g.strokeText(s, x, y); g.fillStyle = color; g.fillText(s, x, y); g.restore();
}
function punch(t, t0, x, y, fn, from = 1.28, d = .28) { if (t < t0) return; const k = lerp(from, 1, out(prog(t, t0, d))); g.save(); g.translate(x, y); g.scale(k, k); g.translate(-x, -y); fn(); g.restore(); }
function put(m, x, y, w, o = {}) { const h = w * m.height / m.width; g.save(); g.translate(x, y); g.rotate(o.r || 0); g.scale(o.flip ? -1 : 1, 1); if (o.drop) { g.shadowColor = o.drop; g.shadowOffsetX = o.dx ?? 16; g.shadowOffsetY = 18; g.shadowBlur = o.blur || 0; } g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, -w / 2, -h / 2, w, h); g.restore(); }
function rays(cx, cy, c, t, n = 18) { g.fillStyle = c; for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + t * .05; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 2200, a, a + 3.1416 / n); g.fill(); } }
function blob(x, y, r, seed = 1) { // adds a paint splat to the current path
  for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.2832, q = r * (1 + .1 * Math.sin(a * 5 + seed) + .08 * Math.sin(a * 9 + seed * 2.3) + .05 * Math.sin(a * 14 + seed)); i ? g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) : g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  for (let i = 0; i < 7; i++) { const a = hash(seed + i) * 6.2832, d = r * (1.2 + .3 * hash(seed + i + 9)), s = r * (.04 + .07 * hash(seed + i + 20)); g.moveTo(x + Math.cos(a) * d + s, y + Math.sin(a) * d); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, s, 0, 6.2832); }
}
function splat(x, y, r, c, seed) { if (r <= 0) return; g.fillStyle = c; g.beginPath(); blob(x, y, r, seed); g.fill(); }
function note(s, y = 1580, o = {}) { text(s, 540, y, o.size || 32, { font: 'bold', align: 'center', color: PAPER, ...o }); }
function pill(s, x, y, size, box, color) { const w = measure(s, size, 'bold') + size * 1.1; g.fillStyle = box; g.beginPath(); g.roundRect(x - w / 2, y - size * 1.02, w, size * 1.42, size * .4); g.fill(); text(s, x, y, size, { font: 'bold', align: 'center', color }); }
function skinText(s, x, y, size, src, px, py, pw, ph, sc) { // letters filled with real chameleon skin
  const c = layer(); drawTo(c, () => { g.imageSmoothingQuality = 'high'; for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { g.save(); g.translate((i + i % 2) * pw * sc , y - size + (j + j % 2) * ph * sc); g.scale(i % 2 ? -1 : 1, j % 2 ? -1 : 1); g.drawImage(src, px, py, pw, ph, 0, 0, pw * sc + 1, ph * sc + 1); g.restore(); } g.globalCompositeOperation = 'destination-in'; text(s, x, y, size, { font: 'bold', align: 'center', color: '#000' }); });
  g.save(); setFont('bold', size); g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = size * .13; g.strokeStyle = CREAM; g.strokeText(s, x, y); g.restore(); g.drawImage(c, 0, 0);
}

// ---------- drawn hide-and-seek (original artwork, not the game) ----------
function chamShape(x, y, s) { // silhouette facing right, in the current fill and stroke colour
  g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(312, 14); g.quadraticCurveTo(292, -52, 232, -72); g.lineTo(160, -140); g.quadraticCurveTo(160, -96, 118, -104); g.quadraticCurveTo(-10, -200, -150, -96); g.quadraticCurveTo(-225, -40, -262, 60); g.lineTo(-205, 84); g.quadraticCurveTo(-60, 130, 110, 84); g.quadraticCurveTo(190, 96, 225, 66); g.quadraticCurveTo(300, 62, 312, 14); g.fill();
  for (const [a, b, c] of [[[-120, 60], [-175, 125], [-115, 172]], [[70, 60], [25, 125], [88, 172]]]) { g.lineWidth = 46; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.stroke(); }
  let p = [-234, 66]; for (let i = 1; i <= 80; i++) { const k = i / 80, a = k * 10.4, r = 92 * (1 - k * .86), q = [-326 + Math.cos(a) * r, 66 + Math.sin(a) * r]; g.lineWidth = 50 * (1 - k) + 12; g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke(); p = q; }
  g.restore();
}
function chamEye(x, y, s, look = 0, ring = '#d9d4c6') { const X = x + 205 * s, Y = y - 18 * s; for (const [r, c, d] of [[40, ring, 0], [27, PAPER, 0], [14, INK, 11]]) { g.fillStyle = c; g.beginPath(); g.arc(X + Math.cos(look) * d * s, Y + Math.sin(look) * d * s, r * s, 0, 6.2832); g.fill(); } }
function drawRoom() {
  fill('#ff8fb1'); for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? '#ff7aa3' : '#ffa7c1'; g.fillRect(i * 80, 0, 80, 1420); } g.fillStyle = SUN; for (let j = 0; j < 18; j++) for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(i * 80 + 40, j * 80 + (i % 2) * 40, 11, 0, 6.2832); g.fill(); }
  g.fillStyle = '#6a2fc9'; g.fillRect(60, 560, 330, 270); g.fillStyle = AQUA; g.fillRect(84, 584, 282, 222); g.fillStyle = LIME; g.beginPath(); g.moveTo(84, 806); g.lineTo(200, 660); g.lineTo(290, 760); g.lineTo(330, 720); g.lineTo(366, 806); g.fill(); g.fillStyle = SUN; g.beginPath(); g.arc(300, 640, 30, 0, 7); g.fill();
  g.fillStyle = '#7b3f1d'; g.fillRect(0, 1180, W, 46); g.fillRect(0, 1420, W, 46); g.fillStyle = '#5a2a10'; g.fillRect(0, 1226, W, 194);
  const col = [HOT, AQUA, SUN, '#5b34d6', LIME, '#ff7a1a', '#1f8fff', CREAM]; let x = 8, i = 0; while (x < W) { const w = 34 + hash(i + 3) * 40, h = 130 + hash(i + 7) * 58; g.fillStyle = col[Math.floor(hash(i * 5 + 1) * 8)]; g.fillRect(x, 1420 - h, w - 5, h); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 6, 1420 - h + 22, w - 17, 8); g.fillRect(x + 6, 1420 - 32, w - 17, 8); x += w; i++; }
  g.fillStyle = '#2b9d8f'; g.fillRect(0, 1466, W, 460); g.fillStyle = '#35b3a3'; for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) if ((i + j) % 2) g.fillRect(i * 96, 1466 + j * 96, 96, 96);
  // potted plant
  g.fillStyle = '#ff7a1a'; g.beginPath(); g.moveTo(850, 1040); g.lineTo(1030, 1040); g.lineTo(1005, 1180); g.lineTo(875, 1180); g.fill(); g.fillStyle = '#1b8f4a'; for (let i = 0; i < 7; i++) { g.save(); g.translate(940, 1045); g.rotate((i - 3) * .36); g.beginPath(); g.ellipse(0, -150, 34, 150, 0, 0, 6.2832); g.fill(); g.restore(); }
}
function hider(paint, look) { // white body, painted left to right until it matches the wall behind it
  const x = 520, y = 1010, s = 1.02; g.drawImage(C.white, 0, 0); if (paint > 0) { g.save(); g.beginPath(); const e = lerp(40, 900, paint); g.moveTo(0, 0); for (let i = 0; i <= 24; i++) g.lineTo(e + 26 * Math.sin(i * 1.7) + 16 * Math.sin(i * 3.1), 700 + i * 25); g.lineTo(0, 1300); g.fill('nonzero'); g.clip(); g.drawImage(C.room, 0, 0); g.drawImage(C.hidden, 0, 0); g.restore(); }
  chamEye(x, y, s, look, paint > .85 ? '#ff7aa3' : '#d9d4c6');
}
function roller(x, y) { g.save(); g.translate(x, y); g.rotate(.12); g.fillStyle = INK; g.fillRect(56, -10, 70, 16); g.fillRect(112, -10, 16, 150); g.fillStyle = '#e8452c'; g.beginPath(); g.roundRect(104, 120, 34, 160, 14); g.fill(); g.fillStyle = SUN; g.beginPath(); g.roundRect(-34, -130, 68, 250, 16); g.fill(); g.fillStyle = HOT; g.fillRect(-34, -60, 68, 34); g.fillRect(-34, 30, 68, 34); g.restore(); }
function torch(x, y, r) { const c = layer(); drawTo(c, () => { g.fillStyle = 'rgba(16,6,48,.86)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill(); }); g.drawImage(c, 0, 0); g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.arc(x, y, r + 10, 0, 6.2832); g.stroke(); g.strokeStyle = SUN; g.lineWidth = 12; g.stroke(); g.save(); g.translate(x, y); g.rotate(.75); g.fillStyle = INK; g.beginPath(); g.roundRect(r + 18, -30, 230, 60, 24); g.fill(); g.restore(); g.fillStyle = 'rgba(255,230,120,.12)'; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill(); }
function laptop(x, y, s, c, t, seed) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.roundRect(-210, -290, 420, 290, 22); g.fill(); g.fillStyle = '#1c1638'; g.fillRect(-188, -268, 376, 246); for (let i = 0; i < 7; i++) { const w = (60 + hash(seed + i) * 200) * clamp((t * 5 + seed) % 14 - i); g.fillStyle = [c, PAPER, SUN][i % 3]; g.fillRect(-166 + (i % 3) * 26, -246 + i * 31, w, 14); } g.fillStyle = '#d8d3e8'; g.beginPath(); g.roundRect(-262, 0, 524, 30, 14); g.fill(); g.restore(); }

// Developer milestones: days since 10 June launch, copies in millions.
const MILE = [[0, 0], [4, 1], [9, 5], [12, 7], [16, 10], [25, 15], [63, 20]];

const raw = [
  [0, t => { // This game took two months to make.   (0:00 is the thumbnail)
    fill(HOT); rays(540, 860, '#ff4f90', t); splat(520, 890, 505 + t * 6, SUN, 3);
    big('2 MONTHS', 540, 478, C.f2, PAPER);
    put(img.amb2, 512, 905 - t * 5, 1190 + t * 14, { drop: 'rgba(90,0,50,.45)', dx: 14 });
    big('20M SOLD', 540, 1452, C.f20, SUN);
    line([['to', 1.25, k1], ['make', 1.36, k1]], 740, 1190, 118, t);
    if (t >= 1) punch(t, 1, 540, 1585, () => pill('Meccha Chameleon', 540, 1590, 78, INK, LIME));
  }],
  [2, t => { // And it sold twenty million copies.
    const u = t - 2; fill(SUN); rays(540, 980, '#ffdf57', t); splat(540, 1010, 480, HOT, 8); put(img.c004, 520 + 30 * (1 - out(prog(t, 2, .4))), 1010, 930 + u * 18, { drop: 'rgba(80,0,40,.4)' });
    line([['And', 2.03, k1], ['it', 2.16, k1], ['sold', 2.23, k1]], 540, 295, 120, t);
    if (t >= 2.6) punch(t, 2.6, 540, 480, () => big(Math.round(20 * out(prog(t, 2.6, .45))) + ' million', 540, 510, 215, PAPER));
    line([['copies', 3.33, ib]], 540, 1440, 130, t); if (t > 2.9) note("The developer's own count, August 2026", 1535, { color: INK, size: 44 });
  }],
  [4.25, t => { // It's called Meccha Chameleon.
    const u = t - 4.25; fill(GRAPE); for (let i = 0; i < 26; i++) splat(hash(i) * W, hash(i + 50) * H, 30 + 60 * hash(i + 90), ['#5423b8', '#38127f'][i % 2], i);
    line([["It's", 4.31, w1], ['called', 4.44, w1]], 540, 360, 120, t);
    if (t >= 4.78) punch(t, 4.78, 540, 600, () => skinText('MECCHA', 540, 690, C.fM, img.amb2, 330, 150, 370, 250, 1.3)); if (t >= 5.1) punch(t, 5.1, 540, 850, () => skinText('CHAMELEON', 540, 900, C.fC, img.nosy, 420, 75, 270, 130, 1.9));
    put(img.nosy, 530 + 520 * (1 - out(prog(t, 4.3, .6))), 1175 - u * 6, 950 + u * 12, { drop: 'rgba(0,0,0,.35)' });
    if (t > 5.15) { g.globalAlpha = prog(t, 5.15, .2); pill('"meccha" = "super" in Japanese slang', 540, 1500, 46, SUN, INK); g.globalAlpha = 1; }
  }],
  [6, t => { // And it costs six dollars.
    const u = t - 6; fill(AQUA); rays(560, 1050, '#2ad6c6', t); line([['And', 6.02, k1], ['it', 6.15, k1], ['costs', 6.22, k1]], 540, 330, 120, t);
    const a = -.06 + .1 * Math.sin(u * 5) * Math.exp(-u * 1.6), p = out(prog(t, 6.05, .35)); g.save(); g.translate(540, 390 - 700 * (1 - p)); g.rotate(a); g.fillStyle = INK; g.beginPath(); g.roundRect(-466, 14, 940, 420, 50); g.fill(); g.fillStyle = PAPER; g.beginPath(); g.roundRect(-480, 0, 940, 420, 50); g.fill(); g.fillStyle = AQUA; g.beginPath(); g.arc(-400, 70, 28, 0, 7); g.fill(); if (t >= 6.5) text('$5.99', 0, 325, 330, { font: 'bold', align: 'center', color: HOT }); g.restore();
    put(img.hell, 540, 1160 - u * 8, 640 + u * 20, { drop: 'rgba(0,50,50,.35)' }); line([['six', 6.56, ib], ['dollars', 6.82, ib]], 540, 1470, 120, t, .42); note('US price', 1580, { color: INK, size: 46 });
  }],
  [7.75, t => { // It's hide and seek. You paint yourself to match the room, and hope nobody spots you.
    const u = t - 7.75;
    if (t < 9.25) { fill(DEEP); for (let i = 0; i < 9; i++) { const x = 130 + (i % 3) * 400 + (hash(i) - .5) * 90, y = 735 + Math.floor(i / 3) * 180 + (hash(i + 5) - .5) * 60, op = t > 8 + hash(i + 30) * .8 && (t * 1.7 + hash(i)) % 1.6 > .12; for (const d of [-44, 44]) { if (op) { g.fillStyle = [SUN, LIME, PAPER, AQUA][i % 4]; g.beginPath(); g.arc(x + d, y, 36, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(x + d + 13 * Math.sin(t * 3 + i), y, 16, 0, 7); g.fill(); } else { g.fillStyle = '#2b1666'; g.fillRect(x + d - 34, y - 4, 68, 8); } } }
      line([["It's", 7.81, w1]], 540, 330, 110, t); punch(t, 7.93, 540, 520, () => big('HIDE', 540, 560, 270, LIME)); line([['and', 8.4, w1]], 540, 1290, 120, t); punch(t, 8.53, 540, 1430, () => big('SEEK', 540, 1510, 250, HOT)); return; }
    const dark = t >= 11.05, z = 1 + (t - 9.25) * .014; cam(z, 0, 0, () => { g.drawImage(C.room, 0, 0); const p = inout(prog(t, 9.44, 1.35)); hider(clamp(p), dark ? Math.PI * .5 + 2.2 * Math.sin(t * 3.2) : .2); if (p < 1 && t > 9.3) roller(lerp(40, 900, p) + 20, 1010 + Math.sin(t * 16) * 60); });
    if (!dark) { line([['You', 9.34, pb], ['paint', 9.44, yb], ['yourself', 9.7, pb]], 540, 330, 108, t, .42); line([['to', 10.07, pb], ['match', 10.19, yb], ['the', 10.56, pb], ['room', 10.64, pb]], 540, 475, 100, t, .42); }
    else { const q = prog(t, 11.05, 1.7), x = lerp(1000, 130, inout(clamp(q * 1.15))), y = 900 + 150 * Math.sin(q * 5); torch(x, y, 215); if (t > 12.5) chamEye(520, 1010, 1.02 * (1 + 0), -.6, '#ff7aa3'); line([['and', 11.12, w1], ['hope', 11.24, w1], ['nobody', 11.49, { font: 'bold', color: SUN }]], 540, 330, 110, t); line([['spots', 11.96, { font: 'bold', color: SUN }], ['you', 12.45, w1]], 540, 470, 130, t); }
    pill('Our own drawing, not the game', 540, 1590, 42, INK, PAPER);
  }],
  [13, t => { // Just two developers made it.
    fill(LIME); rays(540, 900, '#b7ef3a', t); line([['Just', 13.06, k1]], 540, 330, 120, t); punch(t, 13.31, 540, 640, () => { big('2', 540, 790, 520, HOT); }); line([['developers', 13.52, ib]], 540, 930, 130, t);
    [[290, 'Lemorion_1224', AQUA, 13.1], [790, 'Haganeiro', HOT, 13.25]].forEach(([x, n, c, s], i) => { const y = 1235 + 500 * (1 - out(prog(t, s, .35))); laptop(x, y, .86, c, t, i * 4 + 6); pill(n, x, y + 100, 46, INK, PAPER); }); line([['made', 14.08, k1], ['it', 14.33, k1]], 540, 1500, 120, t); note('Usernames shown. Laptops: illustration', 1590, { color: INK, size: 40 });
  }],
  [14.75, t => { // In under two weeks, it sold seven million.
    const u = t - 14.75; fill(HOT); splat(900, 300, 330, '#ff4f90', 5); splat(120, 1500, 380, '#e01c62', 9); line([['In', 14.81, w1], ['under', 14.87, w1]], 540, 320, 110, t); line([['two', 15.05, { font: 'bold', color: SUN }], ['weeks', 15.3, { font: 'bold', color: SUN }]], 540, 450, 130, t);
    const n = Math.floor(12 * prog(t, 14.95, .95)); for (let i = 0; i < 14; i++) { const x = 72 + (i % 7) * 136, y = 760 + Math.floor(i / 7) * 146, on = i < n; g.fillStyle = on ? SUN : 'rgba(255,255,255,.22)'; g.beginPath(); g.roundRect(x, y, 120, 130, 18); g.fill(); text(String(i + 1), x + 60, y + 88, 64, { font: 'bold', align: 'center', color: on ? INK : PAPER }); }
    put(img.amb1, lerp(300, 610, out(prog(t, 14.75, 1.6))), 655, 860, { flip: 1, drop: 'rgba(90,0,40,.35)', dx: 8 });
    line([['it', 15.81, w1], ['sold', 15.95, w1]], 540, 1170, 110, t); if (t >= 16.3) punch(t, 16.3, 540, 1350, () => big('7 million', 540, 1400, 225, PAPER)); note("Developer's count, launch on Steam: June 2026", 1530, { size: 42 });
  }],
  [17.25, t => { // By August, twenty million.
    fill(CREAM); g.strokeStyle = '#efe1bd'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { const y = 1330 - i * 170; g.beginPath(); g.moveTo(90, y); g.lineTo(990, y); g.stroke(); if (i) text(i * 5 + 'M', 90, y - 12, 38, { font: 'bold', color: '#9c8a5c' }); }
    line([['By', 17.31, k1], ['August', 17.43, k1]], 540, 330, 130, t); const X = d => 200 + d / 63 * 760, Y = v => 1330 - v * 34, L = MILE.map(([d, v]) => [X(d), Y(v)]), p = inout(prog(t, 17.3, .85)); 
    g.lineJoin = g.lineCap = 'round'; stroke(L, 1, 'rgba(0,0,0,.08)', 14); const e = stroke(L, p, HOT, 26); g.lineCap = 'butt'; L.forEach(([x, y], i) => { if (i && e[0] >= x - 1) { g.fillStyle = INK; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); } });
    if (p < 1) put(img.c004, e[0], e[1] - 70, 250); else put(img.c004, 740, 1090, 500, { drop: 'rgba(0,0,0,.2)' }); text('June 10', 200, 1395, 40, { font: 'bold', color: INK }); text('Aug 12', 975, 1395, 40, { font: 'bold', color: INK, align: 'right' });
    if (t >= 17.97) punch(t, 17.97, 540, 500, () => big('20 million', 540, 555, 200, AQUA)); note("Copies sold, developer's milestones", 1500, { color: INK, size: 44 });
  }],
  [19, t => { // One estimate puts its Steam sales at ninety-three million dollars.
    const u = t - 19, hit = t >= 21.24; fill('#0b6b3a'); g.save(); g.imageSmoothingQuality = 'high'; const z = .98 + u * .018; g.drawImage(img.c002, 480 - 560 * z, 980 - 520 * z, 1920 * z, 1280 * z); g.restore(); const r = g.createLinearGradient(0, 430, 0, 760); r.addColorStop(0, '#0b6b3a'); r.addColorStop(1, 'rgba(11,107,58,0)'); g.fillStyle = '#0b6b3a'; g.fillRect(0, 0, W, 431); g.fillStyle = r; g.fillRect(0, 430, W, 330); const q = g.createLinearGradient(0, 1180, 0, 1430); q.addColorStop(0, 'rgba(4,40,22,0)'); q.addColorStop(1, '#042816'); g.fillStyle = q; g.fillRect(0, 1180, W, 250); g.fillStyle = '#042816'; g.fillRect(0, 1429, W, 500);
    if (!hit) { line([['One', 19.06, w1], ['estimate', 19.25, { font: 'bold', color: SUN }]], 540, 330, 124, t); line([['puts', 19.69, w1], ['its', 19.91, w1], ['Steam', 20.04, w1], ['sales', 20.35, w1]], 540, 470, 104, t); line([['at', 21.11, w1]], 540, 600, 104, t); }
    else { punch(t, 21.24, 540, 450, () => big('$93', 540, 510, 400, SUN)); if (t >= 21.89) punch(t, 21.89, 540, 640, () => big('million', 540, 730, 170, PAPER)); }
    if (t > 19.3) pill('Alinea Analytics estimate, Dec 2026', 540, 1385, 50, SUN, INK); if (t > 20.2) { note("Before Steam's cut and tax.", 1475, { size: 50 }); note("Not what the developers took home.", 1540, { size: 50 }); }
  }],
  [23.25, t => { // By one count, only one new game sold more copies this year. GTA 6.
    const up = inout(prog(t, 26.75, .45)), hit = t >= 27.1; fill(hit ? DEEP : '#1c8cff'); if (!hit) rays(540, 1000, '#3399ff', t); else dots(50, 210, 980, 1300, 70, t, HOT);
    const un = lerp(26, 14.2, up), base = 1400, h1 = 20 * un, h2 = 61.8 * un, x1 = 90, bw = 430; g.fillStyle = LIME; g.fillRect(x1, base - h1, bw, h1); text('20M', x1 + bw / 2, base - h1 / 2 + 45, 150, { font: 'bold', align: 'center', color: INK });
    if (t > 26.7) { g.fillStyle = HOT; g.fillRect(560, base - h2 * out(prog(t, 26.85, .4)), bw, h2 * out(prog(t, 26.85, .4))); if (t > 27.2) { text('61.8M', 775, base - 60, 140, { font: 'bold', align: 'center' }); } } else { g.setLineDash([26, 20]); g.strokeStyle = PAPER; g.lineWidth = 8; g.strokeRect(564, 850, bw - 8, base - 850); g.setLineDash([]); text('?', 775, 1190, 330, { font: 'bold', align: 'center', alpha: .6 + .4 * Math.sin(t * 9) }); }
    put(img.nosy, 285, base - h1 - 118, 520, { drop: 'rgba(0,0,0,.25)', dx: 8 }); text('Meccha', x1 + bw / 2, base + 62, 54, { font: 'bold', align: 'center' }); if (hit) text('GTA 6', 775, base + 62, 54, { font: 'bold', align: 'center' }); else text('Only one', 775, base + 62, 54, { font: 'bold', align: 'center' });
    if (!hit) { line([['By', 23.31, w1], ['one', 23.39, w1], ['count,', 23.67, w1]], t < 24.05 ? 540 : OFF, 400, 124, t); line([['only', 24.08, w1], ['one', 24.38, yb], ['new', 24.63, w1], ['game', 24.82, w1]], t >= 24.05 ? 540 : OFF, 330, 108, t); line([['sold', 25.13, w1], ['more', 25.47, yb], ['copies', 25.69, w1]], 540, 460, 108, t); line([['this', 26.2, w1], ['year', 26.42, w1]], 540, 585, 108, t); }
    else punch(t, 27.1, 290, 500, () => { big('GTA', 300, 480, 215, PAPER, HOT); if (t >= 27.75) big('6', 300, 780, 330, SUN, HOT); });
    note('Alinea Analytics estimates, to Dec 16, 2026', 1530, { size: 38 }); note('New games on Steam, PlayStation and Xbox', 1580, { size: 38 });
  }],
  [28.5, t => { // Got two months free?   (ends on the opening colours, so the loop is clean)
    fill(HOT); rays(540, 860, '#ff4f90', t); splat(540, 960, 500, SUN, 11); put(img.hell, 540, 960, 760 + (t - 28.5) * 24, { drop: 'rgba(90,0,50,.4)' });
    line([['Got', 28.56, w1]], 540, 330, 130, t); if (t >= 28.75) punch(t, 28.75, 540, 480, () => big('2 months', 540, 530, 225, PAPER)); if (t >= 29.18) punch(t, 29.18, 540, 1400, () => big('free?', 540, 1470, 290, SUN));
  }],
];
// Paint-splat wipe: the new scene bursts through the old one.
const wipe = { 2: .32, 4.25: .38, 7.75: .38, 13: .3, 14.75: .38, 19: .38, 23.25: .36, 28.5: .34 };
const scenes = raw.map(([t0, fn], i) => [t0, t => {
  fn(t); const d = wipe[t0]; if (!d || t >= t0 + d) return; const p = .12 + .88 * prog(t, t0, d), c = layer();
  drawTo(c, () => { raw[i - 1][1](t0 - .001); g.globalCompositeOperation = 'destination-out'; g.beginPath(); [[540, 900, 1500], [150, 400, 800], [950, 1500, 800], [900, 300, 700], [150, 1600, 700]].forEach(([x, y, r], j) => { g.moveTo(x, y); blob(x, y, r * p * p, i + j * 3); }); g.fill(); });
  g.drawImage(c, 0, 0);
}]);
const enter = {};
const hits = [6, 11.05, 17.25, 27.1], bright = raw.map(s => s[0]);

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['amb2', 'c004', 'nosy', 'hell', 'amb1'].map(k => get(k, `photos/${k}.webp`)), get('c002', 'photos/c002.jpg')]);
  img.amb2 = (m => drawTo(layer(m.width, m.height), () => { g.filter = 'saturate(1.55) brightness(1.2) contrast(1.06)'; g.drawImage(m, 0, 0); }))(img.amb2); // colour lift only
  C.f2 = fit('2 MONTHS', 930); C.f20 = fit('20M SOLD', 930); C.fM = fit('MECCHA', 900); C.fC = fit('CHAMELEON', 930);
  C.room = drawTo(layer(), drawRoom); C.white = drawTo(layer(), () => { g.fillStyle = g.strokeStyle = PAPER; g.shadowColor = 'rgba(60,0,30,.35)'; g.shadowBlur = 24; g.shadowOffsetY = 10; chamShape(520, 1010, 1.02); });
  C.hidden = drawTo(layer(), () => { g.globalAlpha = 1; g.fillStyle = g.strokeStyle = '#7a1040'; chamShape(520, 1010, 1.02); g.globalCompositeOperation = 'destination-out'; g.fillStyle = g.strokeStyle = '#000'; chamShape(521, 1007, 1.005); }); // faint edge so sharp eyes can find it
  C.hidden = (h => drawTo(layer(), () => { g.globalAlpha = .4; g.drawImage(h, 0, 0); }))(C.hidden);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
