// "$100M?": 26.5 s vertical Short about Tom Holland's reported pay. Look: paper collage (cut-out stickers, payslip, ticket stubs).
// Words sit on the recorded voice (words.json). Key text stays above y = 1520.
const DUR = 26.5, FPS = 24, LIME = '#c9ff3b', FOREST = '#07382a', EMER = '#0c8f58', CREAM = '#f5f0e1', GOLD = '#ffcf3f', GREY = '#5d655f';
const A = layer(), B = layer(), img = {}, stk = {}, tone = {};
const cb = { box: CREAM, color: INK }, ib = { box: INK, color: CREAM }, lb = { box: LIME, color: INK }, OFF = -2000;

function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
const PAD = 24;
function sticker(m, w = 13) { // cream paper edge around a cut-out
  const c = layer(m.width + PAD * 2, m.height + PAD * 2), s = layer(c.width, c.height), q = s.getContext('2d'), r = c.getContext('2d');
  for (let i = 0; i < 32; i++) q.drawImage(m, PAD + Math.cos(i * Math.PI / 16) * w, PAD + Math.sin(i * Math.PI / 16) * w);
  q.globalCompositeOperation = 'source-in'; q.fillStyle = CREAM; q.fillRect(0, 0, c.width, c.height);
  r.shadowColor = 'rgba(0,20,10,.55)'; r.shadowBlur = 18; r.shadowOffsetY = 6; r.drawImage(s, 0, 0); r.shadowColor = 'transparent'; r.drawImage(m, PAD, PAD); return c;
}
// Image point (fx, fy) lands on screen point (sx, sy).
function pic(m, k, fx, fy, sx, sy, rot = 0) { const p = m.sticker ? PAD : 0; g.save(); g.translate(sx, sy); g.rotate(rot); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, -(fx + p) * k, -(fy + p) * k, m.width * k, m.height * k); g.restore(); }
function flood(c) { g.fillStyle = c; g.fillRect(0, 0, W, H); }
function rays(c, t, cy = 900) { g.fillStyle = c; for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7 + t * .06; g.beginPath(); g.moveTo(540, cy); g.lineTo(540 + 2200 * Math.cos(a), cy + 2200 * Math.sin(a)); g.lineTo(540 + 2200 * Math.cos(a + .22), cy + 2200 * Math.sin(a + .22)); g.fill(); } }
function shade(y0, y1, a0, a1, rgb = '3,20,14') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${rgb},${a0})`); r.addColorStop(1, `rgba(${rgb},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function tall(s, x, y, size, o = {}) { const { sy = 1.45, k = 1, shadow } = o; g.save(); g.translate(x, y); g.scale(k, k * sy); if (shadow) { text(s, size * .035, size * .03, size, { font: 'bold', align: 'center', ...o, color: shadow }); } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
const pop = (t, t0, d = .28) => { const p = prog(t, t0, d); return p <= 0 ? 0 : 1 + .16 * Math.sin(p * Math.PI) * (1 - p) - (1 - out(p)); };
function small(s, y, o = {}) { text(s, 540, y, 32, { font: 'mono', align: 'center', ...o }); }
function credit(s, color = CREAM) { text(s, 540, 1845, 24, { font: 'mono', align: 'center', color, alpha: .75 }); }
function card(x, y, w, h, c = CREAM, rot = 0) { g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.translate(-w / 2, -h / 2); g.shadowColor = 'rgba(0,20,10,.5)'; g.shadowBlur = 40; g.shadowOffsetY = 18; g.fillStyle = c; g.fillRect(0, 0, w, h); g.shadowColor = 'transparent'; }
function slip(x, y, w, h, c) { // payslip with a zigzag bottom, drawn from its own top left corner
  g.save(); g.translate(x, y); g.shadowColor = 'rgba(0,20,10,.5)'; g.shadowBlur = 40; g.shadowOffsetY = 18; g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h);
  const n = 22; for (let i = 0; i < n; i++) { g.lineTo(w - (i + .5) * w / n, h + 24); g.lineTo(w - (i + 1) * w / n, h); } g.closePath(); g.fill(); g.shadowColor = 'transparent';
}
function stub(x, y, rot, c, k = 1) { // generic cinema ticket
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.beginPath(); g.rect(-190, -62, 380, 124); for (const s of [-1, 1]) { g.moveTo(s * 190 + 24, 0); g.arc(s * 190, 0, 24, 0, 7); } g.fillStyle = c; g.fill('evenodd');
  g.fillStyle = INK; g.globalAlpha = .8; for (let i = 0; i < 7; i++) g.fillRect(98, -54 + i * 16, 4, 8); g.globalAlpha = 1; text('TICKET', -48, 18, 52, { font: 'num', align: 'center', color: INK }); g.restore();
}
function stamp(s, x, y, size, t, t0, c, rot = -.12) { if (t < t0) return; const k = 1.7 - .7 * out(prog(t, t0, .2)); g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); const w = measure(s, size, 'bold'); g.strokeStyle = c; g.lineWidth = 10; g.strokeRect(-w / 2 - 34, -size * .95, w + 68, size * 1.35); text(s, 0, 0, size, { font: 'bold', align: 'center', color: c }); g.restore(); }

const BILLS = (z, dx = 0) => { g.imageSmoothingQuality = 'high'; const k = 1.8 * z; g.drawImage(tone.money, 540 - 800 * k + dx, 960 - 533 * k, 1600 * k, 1067 * k); };

const scenes = [
  [0, t => { // Tom Holland could make a hundred million dollars / from one Spider-Man movie.
    if (t < 2.5) {
      BILLS(1 + t * .015); const b = t < 1.12 ? 1 : 1 + .05 * Math.max(0, 1 - (t - 1.12) / .35);
      tall('$100M?', 540, 556, 284, { color: LIME, shadow: '#04261b', k: b });
      pic(stk.r1, .856 + t * .008, 640, 1924, 542, 2086); shade(1500, 1920, 0, .8);
      line([['Tom', -1, cb], ['Holland', -1, cb]], t < .77 ? 540 : OFF, 1515, 104, t, .4);
      line([['could', .77, cb], ['make', .89, cb]], t >= .77 && t < 1.12 ? 540 : OFF, 1515, 104, t, .4);
      line([['$100', 1.12, lb], ['million', 1.63, lb]], t >= 1.12 ? 540 : OFF, 1515, 112, t, .4);
    } else {
      const u = t - 2.5; flood(LIME); rays('#b4ec22', t, 900); tall('1', 795, 1190, 760, { color: FOREST, k: pop(t, 2.86), sy: 1.25 });
      pic(stk.s2, .93 + u * .02, 620, 1892, 430 - 500 * (1 - out(prog(t, 2.5, .3))), 1935); shade(1420, 1920, 0, .75);
      line([['from', 2.56, ib], ['one', 2.89, ib]], t < 3.04 ? 540 : OFF, 1490, 108, t, .4); line([['Spider-Man', 3.04, cb], ['movie', 3.76, cb]], t >= 3.04 ? 540 : OFF, 1490, 104, t, .4);
      credit('Photo (2016): Gage Skidmore, CC BY-SA 2.0');
    }
    if (t < 2.5) credit('Photo: Philip Romano, CC BY-SA 4.0');
  }],
  [4.5, t => { // That's what's being reported. And here's how.
    const u = t - 4.5;
    if (t < 6) {
      flood('#d9d3c0'); g.fillStyle = 'rgba(60,60,40,.10)'; for (let y = 60; y < H; y += 34) for (let c = 0; c < 3; c++) g.fillRect(50 + c * 340, y, 300 * (.72 + .28 * hash(y + c)), 9);
      card(80, 440, 920, 930, CREAM, -.025 + u * .006); text('MOVIE MONEY', 460, 92, 62, { font: 'num', align: 'center', color: INK }); g.fillStyle = INK; g.fillRect(36, 118, 848, 5);
      g.beginPath(); g.rect(36, 146, 848, 610); g.clip(); g.drawImage(tone.r6, 36 - 60, 146 - 60 - u * 14, 960, 1443); g.restore();
      card(80, 440, 920, 930, 'rgba(0,0,0,0)', -.025 + u * .006); text('Source: TheWrap,', 460, 828, 54, { font: 'mono', align: 'center', color: INK }); text('citing three insiders', 460, 892, 50, { font: 'mono', align: 'center', color: INK }); g.restore();
      line([["That's", 4.56, { color: INK }], ["what's", 4.75, { color: INK }], ['being', 5.01, { color: INK }]], 540, 350, 112, t); stamp('REPORTED', 540, 1500, 140, t, 5.2, EMER, -.05); credit('Photo: Philip Romano, CC BY-SA 4.0', INK);
    } else {
      flood(EMER); rays('#0a7f4e', t, 960); g.save(); g.translate(540, 830); const k = pop(t, 6.4); if (k) tall('HOW?', 0, 110, 330, { color: LIME, k }); g.restore();
      line([['And', 5.98], ["here's", 6.16]], 540, 470, 150, t); const y = lerp(1250, 1120, out(prog(t, 6, .45))); slip(130, y, 820, 900, CREAM); text('PAY SLIP', 410, 170, 130, { font: 'num', align: 'center', color: INK }); g.fillStyle = INK; g.fillRect(40, 220, 740, 6); for (let i = 0; i < 5; i++) { g.fillStyle = '#d5cfba'; g.fillRect(40, 280 + i * 78, 420, 24); g.fillRect(620, 280 + i * 78, 160, 24); } g.restore();
    }
  }],
  [7.25, t => { // His base pay is reportedly at least twenty million. / Double what he got last time.
    const u = t - 7.25;
    if (t < 10.45) {
      flood(FOREST); rays('#0a4635', t, 960); slip(90, 250 + 700 * (1 - out(prog(t, 7.25, .35))), 900, 1010, CREAM);
      text('PAY SLIP', 50, 118, 84, { font: 'num', color: INK }); g.fillStyle = INK; g.fillRect(50, 150, 800, 6);
      g.save(); g.beginPath(); g.rect(50, 190, 300, 370); g.clip(); const z = .52 + u * .008; g.imageSmoothingQuality = 'high'; g.drawImage(img.r4, 200 - 700 * z, 380 - 480 * z, 1280 * z, 1924 * z); g.restore();
      text('Name', 390, 240, 34, { font: 'mono', color: GREY }); text('Tom Holland', 390, 305, 74, { font: 'bold', color: INK }); text('Job', 390, 385, 34, { font: 'mono', color: GREY }); text('Spider-Man:', 390, 445, 64, { font: 'bold', color: INK }); text('Brand New Day', 390, 515, 64, { font: 'bold', color: INK });
      g.fillStyle = '#cfc9b4'; g.fillRect(50, 600, 800, 4); if (t > 7.44) popWord('Base pay', 50, 690, 74, t, 7.44, { font: 'bold', color: INK }); if (t > 8.34) text('reported', 850, 690, 42, { font: 'mono', align: 'right', color: GREY });
      const k = pop(t, 9.34); if (k) { g.fillStyle = LIME; g.fillRect(50, 725, 800 * out(prog(t, 9.3, .25)), 240); tall('$20M+', 450, 930, 235, { color: INK, k, sy: 1.15 }); } g.restore();
      line([['His', 7.31, cb], ['base', 7.44, cb], ['pay', 7.8, cb]], t < 8.2 ? 540 : OFF, 1450, 108, t, .4); line([['is', 8.2, cb], ['reportedly', 8.34, cb]], t >= 8.2 && t < 8.96 ? 540 : OFF, 1450, 108, t, .4); line([['at', 8.96, cb], ['least', 9.07, cb]], t >= 8.96 && t < 9.34 ? 540 : OFF, 1450, 108, t, .4); line([['$20', 9.34, lb], ['million', 9.63, lb]], t >= 9.34 ? 540 : OFF, 1450, 112, t, .4);
      credit('Illustration, not a real document. Photo: Philip Romano, CC BY-SA 4.0');
    } else {
      flood(LIME); g.fillStyle = '#b8f02a'; for (let y = 0; y < H; y += 120) g.fillRect(0, y, W, 60);
      const base = 1310, un = 330, p = out(prog(t, 10.54, .45)), bar = (x, h, lab, s, c) => { if (h < 2) return; g.save(); g.beginPath(); g.rect(x, base - h, 400, h); g.clip(); g.drawImage(tone.money, x - 300, base - 1100, 1800, 1200); g.fillStyle = c; g.fillRect(x, base - h, 400, h); g.restore(); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(x, base - h, 400, h); };
      bar(100, un, '', '', 'rgba(4,38,27,.35)'); bar(580, un + un * p, '', '', 'rgba(12,143,88,.2)'); g.fillStyle = INK; g.fillRect(60, base, 960, 10);
      tall('$10M', 300, base - 105, 150, { color: CREAM, sy: 1.2 }); tall('$20M+', 780, base - 260, 122, { color: CREAM, sy: 1.2, k: Math.max(.01, pop(t, 10.6)) });
      text('No Way Home', 300, base + 66, 48, { font: 'bold', align: 'center', color: INK }); text('Brand New Day', 780, base + 66, 48, { font: 'bold', align: 'center', color: INK }); small('Reported base pay', base + 125, { color: INK });
      tall('2×', 300, 850, 330, { color: FOREST, k: Math.max(.01, pop(t, 10.54)), sy: 1.2 });
      line([['Double', 10.5, { box: INK, color: LIME }]], 540, 380, 170, t); line([['what', 10.85, { color: INK }], ['he', 11.01, { color: INK }], ['got', 11.08, { color: INK }], ['last', 11.3, { color: INK }], ['time', 11.63, { color: INK }]], 540, 530, 100, t);
    }
  }],
  [12.5, t => { // The rest is bonuses. / The more tickets it sells, the more he makes.
    const u = t - 12.5;
    if (t < 14) {
      flood(GOLD); rays('#f7bf22', t, 1000); const k = pop(t, 13.1); line([['The', 12.52, { color: INK }], ['rest', 12.62, { color: INK }], ['is', 12.97, { color: INK }]], 540, 340, 124, t); if (k) tall('BONUSES', 540, 620, 232, { color: FOREST, k, sy: 1.5 });
      pic(stk.s1, .87 + u * .025, 640, 1455, 540, 1935 + 500 * (1 - out(prog(t, 12.5, .3)))); credit('Photo (2016): Gage Skidmore, CC BY-SA 2.0');
    } else {
      const v = prog(t, 14.05, 2.2), top = lerp(1640, 1130, v); flood('#04261b'); g.drawImage(tone.seats, -260, 0, 2880, 1920); shade(0, 900, .7, 0);
            const cols = [LIME, GOLD, CREAM]; for (const air of [1, 0]) { if (!air) pic(stk.r5, .5, 580, 1924, 540, top + 330 + Math.sin(t * 20) * 3, Math.sin(t * 5) * .012);
      for (let i = 0; i < 40; i++) { const r = Math.floor(i / 4), y = 1870 - r * 74, x = 135 + (i % 4) * 270 + (r % 2 ? 40 : -20), t0 = 14 + i * .055, p = prog(t, t0, .25); if ((r >= 3 && p < 1) !== !!air) continue; if (p > 0 || r < 3) stub(x, y - 900 * (r < 3 ? 0 : 1 - out(p)), (hash(i) - .5) * .24, cols[(i * 7 + r) % 3], .95); } }
      line([['The', 14.0], ['more', 14.2, { color: LIME }], ['tickets', 14.46]], t < 15.44 ? 540 : OFF, 340, 116, t); line([['it', 14.84], ['sells,', 14.96]], t < 15.44 ? 540 : OFF, 480, 116, t); line([['the', 15.44], ['more', 15.52, { color: LIME }]], t >= 15.44 ? 540 : OFF, 340, 124, t); line([['he', 15.74], ['makes', 15.81, { color: LIME }]], t >= 15.44 ? 540 : OFF, 480, 124, t);
      g.fillStyle = INK; g.fillRect(260, 1815, 560, 46); credit('Photo: Philip Romano, CC BY-SA 4.0');
    }
  }],
  [16.75, t => { // And it sold a lot. / Two and a half billion dollars.
    const u = t - 16.75, two = t >= 17.98;
    if (!two) { flood(EMER); rays('#0a7f4e', t, 1000); tall('A  LOT', 540, 640, 350, { color: LIME, k: pop(t, 17.31), sy: 1.55 }); }
    else { BILLS(1.1 + (t - 18) * .02); shade(0, 900, .75, .1); const s = t < 18.36 ? '$2' : '$2.5B'; tall(s, 540, 610, 380, { color: LIME, shadow: '#04261b', k: pop(t, t < 18.36 ? 18.0 : 18.34), sy: 1.35 }); }
    pic(stk.b1, two ? 1.0 + (t - 18) * .012 : 1.0, 560, 1650, two ? 560 : 500, 2060 + (two ? 0 : 130) + 700 * (1 - out(prog(t, 16.75, .35))) + (two ? 200 : 0), 0); shade(1450, 1920, 0, .85);
    if (!two) line([['And', 16.77, cb], ['it', 16.9, cb], ['sold', 16.97, cb]], 540, 1490, 116, t, .4);
    else { line([['$2.5', 18.02, lb], ['billion', 18.64, lb]], 540, 1450, 120, t, .4); small('Worldwide ticket sales, not his pay', 1545, { alpha: prog(t, 18.6, .2) }); }
    credit('Photo (2019): Purplehighlighter24, CC BY-SA 4.0');
  }],
  [20.25, t => { // It's the biggest movie of the year. / And those bonuses? / Reportedly, there's no limit.
    if (t < 22.1) {
      flood(CREAM); g.strokeStyle = '#e0dac5'; g.lineWidth = 2; for (let x = 60; x < W; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
      const ink = { color: INK }; line([["It's", 20.27, ink], ['the', 20.47, ink], ['biggest', 20.57, { box: LIME, color: INK, font: 'bold' }]], 540, 350, 120, t, .4); line([['movie', 20.97, ink], ['of', 21.32, ink], ['the', 21.41, ink], ['year', 21.5, ink]], 540, 510, 120, t);
      [['Spider-Man: Brand New Day', 2.54, '$2.54B', EMER], ['The Odyssey', 1.81, '$1.81B', '#a9ad9c'], ['Avengers: Doomsday (so far)', 1.1, '$1B+', '#a9ad9c']].forEach(([lab, v, s, c], i) => { const y = 700 + i * 265, p = out(prog(t, 20.3 + i * .1, .5)), h = i ? 96 : 130; text(lab, 70, y, 50, { font: 'bold', color: INK }); g.fillStyle = c; g.fillRect(70, y + 24, v / 2.54 * 900 * p, h); if (p > .5) text(s, 70 + v / 2.54 * 900 * p - 24, y + 24 + h / 2 + 26, 74, { font: 'bold', align: 'right', color: i ? INK : LIME }); });
      small('2026 films, worldwide box office, late December', 1500, { color: GREY });
    } else if (t < 23.45) {
      flood(LIME); rays('#b4ec22', t, 800); pic(stk.r2, 1.02 + (t - 22.1) * .02, 690, 640, 540, 600); shade(1250, 1920, 0, .7); line([['And', 22.12, cb], ['those', 22.31, cb]], 540, 1360, 112, t, .4); line([['bonuses?', 22.56, { ...lb, font: 'bold' }]], 540, 1510, 124, t); credit('Photo: Philip Romano, CC BY-SA 4.0');
    } else {
      const u = t - 23.45, up = t >= 24.4; BILLS(1.03 + u * .012);
      if (!up) { const p = inout(prog(t, 23.45, .95)), y = lerp(1500, 410, p); g.fillStyle = '#17a566'; g.fillRect(90, y, 200, 1920 - y); g.fillRect(790, y + 90, 200, 1920); g.save(); g.setLineDash([36, 22]); stroke([[40, 400], [1040, 400]], 1, CREAM, 10); g.restore(); text('CAP?', 540, 360, 110, { font: 'num', align: 'center' }); }
      else { g.fillStyle = '#17a566'; const q = out(prog(t, 24.4, .3)), y = lerp(410, -50, q); g.fillRect(90, y, 200, 1970); g.fillRect(790, y, 200, 1970); shade(0, 900, .6, 0); }
      pic(stk.r1, .856 + u * .006, 640, 1924, 542, 2086); shade(1500, 1920, 0, .8);
      const k = pop(t, 24.44); if (k) tall('NO LIMIT', 540, 540, 236, { color: LIME, shadow: '#04261b', k, sy: 1.6 });
      line([['Reportedly,', 23.47, cb]], t < 24.24 ? 540 : OFF, 1515, 116, t); line([["there's", 24.24, cb], ['no', 24.47, lb], ['limit', 24.65, lb]], t >= 24.24 ? 540 : OFF, 1515, 112, t, .4); credit('Reported by TheWrap, not confirmed. Photo: Philip Romano, CC BY-SA 4.0');
    }
  }],
];
const enter = {}, hits = [2.5, 10.45, 14, 18.0, 24.42], bright = [4.5, 7.25, 12.5];
// Torn-paper wipe at every scene change: the new scene slides across behind a ragged cream edge.
[[1, 1], [2, -1], [3, 1], [4, -1], [5, 1]].forEach(([i, dir]) => {
  const [t0, fn] = scenes[i], prev = scenes[i - 1][1], d = .3;
  scenes[i][1] = t => {
    if (t >= t0 + d) return fn(t);
    const p = .15 + .85 * out(prog(t, t0, d)), edge = o => { g.beginPath(); const X = y => { const x = p * (W + 160) - 40 + 26 * (hash(Math.round(y / 40) * 3.1 + i) - .5) + 60 * (y / H - .5) + o; return dir > 0 ? x : W - x; }; g.moveTo(dir > 0 ? -20 : W + 20, 0); for (let y = 0; y <= H; y += 40) g.lineTo(X(y), y); g.lineTo(dir > 0 ? -20 : W + 20, H); g.closePath(); };
    prev(t0 - .001); g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; edge(26); g.fillStyle = '#fffdf4'; g.fill(); g.restore(); g.save(); edge(0); g.clip(); fn(t); g.restore();
  };
});

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['r1', 'r2', 'r5', 's1', 's2', 'b1'].map(k => get(k, `photos/${k}.webp`)), ...['r4', 'r6', 'money', 'seats'].map(k => get(k, `photos/${k}.jpg`))]);
  for (const k of ['r1', 'r2', 'r5', 's1', 's2', 'b1']) { stk[k] = sticker(img[k]); stk[k].sticker = true; }
  tone.money = duo(img.money, '#032319', '#17a566', 1.1, -.12); tone.seats = duo(img.seats, '#02120c', '#17a566', 1.5, .12); tone.r6 = duo(img.r6, '#10241b', '#f0ead8', 1.25, .05);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
