// "He wrote himself a $10 million check": 30.5 s vertical Short. Paper-cut look: check paper, torn-page cuts, sticker cut-outs.
// Words sit on the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 30.5, FPS = 24, MINT = '#cfe6d2', FOREST = '#0b3f30', YOLK = '#ffc928', CORAL = '#f4502f', CREAM = '#f8f1df', PEN = '#1b2f7a', LEATHER = '#6b3a1e';
const A = layer(), B = layer(), img = {}, cut = {}, tone = {};
const onInk = { box: INK, color: PAPER }, onCream = { box: CREAM, color: INK }, onYolk = { box: YOLK, color: INK }, dark = { color: INK }, OFF = -3000;

function pic(m, scale, fx, fy, sx = 540, sy = 960) { g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); }
function shade(y0, y1, a0, a1) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(3,8,6,${a0})`); r.addColorStop(1, `rgba(3,8,6,${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function floor(y0, y1) { shade(y0, y1, 0, 1); g.fillStyle = 'rgb(3,8,6)'; g.fillRect(0, y1 - 1, W, H - y1 + 1); } // hides where a photo ends
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 31 : 24, { font: 'mono', align: 'center', alpha: .75, ...o }); }
function rays(a, b, t, cy = 700) { fill(a); g.save(); g.translate(540, cy); g.rotate(t * .03); g.fillStyle = b; for (let i = 0; i < 18; i++) { g.rotate(Math.PI / 9); g.beginPath(); g.moveTo(0, 0); g.lineTo(-170, -1700); g.lineTo(170, -1700); g.fill(); } g.restore(); }
function guilloche(w, h, color, step = 22, amp = 26, off = 0) { // woven security lines, as on printed checks
  g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.strokeStyle = color; g.lineWidth = 1.6;
  for (let k = -2; k < h / step + 3; k++) for (const s of [1, -1]) { g.beginPath(); for (let x = 0; x <= w; x += 12) { const y = k * step + s * amp * Math.sin(x * .021 + k * .25 + off); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore();
}
function sticker(m, r = 9, color = CREAM) { // paper-cut edge around a cut-out photo
  const s = 2, pad = 24, o = layer(m.width * s + pad * 2, m.height * s + pad * 2), sil = layer(o.width, o.height);
  drawTo(sil, () => { g.imageSmoothingQuality = 'high'; g.drawImage(m, pad, pad, m.width * s, m.height * s); g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, o.width, o.height); const im = g.getImageData(0, 0, o.width, o.height), d = im.data; for (let i = 3; i < d.length; i += 4) d[i] = clamp((d[i] - 120) * 6, 0, 255); g.putImageData(im, 0, 0); });
  drawTo(o, () => { for (let a = 0; a < 28; a++) g.drawImage(sil, Math.cos(a * Math.PI / 14) * r, Math.sin(a * Math.PI / 14) * r); g.imageSmoothingQuality = 'high'; g.drawImage(m, pad, pad, m.width * s, m.height * s); });
  return { c: o, s, pad };
}
// Sticker placed so that photo point (fx, fy) sits at (sx, sy), at k screen pixels per photo pixel.
function put(q, k, fx, fy, sx, sy, rot = 0, sh = true) { g.save(); g.translate(sx, sy); g.rotate(rot); if (sh) { g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; g.shadowOffsetY = 14; } g.imageSmoothingQuality = 'high'; const z = k / q.s; g.drawImage(q.c, -(fx * q.s + q.pad) * z, -(fy * q.s + q.pad) * z, q.c.width * z, q.c.height * z); g.restore(); }

// The drawn check, 1000 x 450, centred on the origin. No bank, no account number, no signature.
const CW = 1000, CH = 450;
function checkArt({ payee = '', date = '', words = '', memo = '', amount = '', big, sign = '' } = {}) {
  g.save(); g.translate(-CW / 2, -CH / 2); g.drawImage(tone.paper, 0, 0);
  const label = (s, x, y) => text(s, x, y, 21, { font: 'mono', color: '#2b5a49' }), rule = (x, y, w) => { g.fillStyle = '#2b5a49'; g.fillRect(x, y, w, 2.5); }, hand = (s, x, y, z) => text(s, x, y, z, { font: 'serif', color: PEN });
  const squares = () => { g.fillStyle = '#1c3d32'; for (let i = 0; i < 30; i++) if (i % 11 !== 10) g.fillRect(48 + i * 20, 412, hash(i) > .5 ? 11 : 6, 16); };
  if (big) { text('PAY TO', 46, 104, 34, { font: 'mono', color: '#2b5a49' }); rule(190, 112, 764); hand('Jim Carrey', 214, 100, 104); text(big, CW / 2, 372, 312, { font: 'bold', align: 'center', color: INK }); squares(); }
  else {
    label('DRAWN ILLUSTRATION', 44, 66); label('DATE', 540, 76); rule(604, 82, 350); hand(date, 612, 74, 50);
    label('PAY TO', 44, 178); rule(140, 184, 500); hand(payee, 156, 174, 66);
    g.strokeStyle = '#2b5a49'; g.lineWidth = 3; g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(668, 124, 288, 72); g.strokeRect(668, 124, 288, 72); text(amount, 682, 178, 49, { font: 'bold', color: INK });
    rule(44, 274, 780); hand(words, 56, 264, 58); label('DOLLARS', 838, 274);
    label('FOR', 44, 366); rule(100, 372, 440); hand(memo, 108, 362, 50); label(sign || 'SIGNATURE', 700, 400); rule(620, 372, 336);
    squares();
  }
  g.restore();
}
function check(x, y, k, rot, o) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 40; g.shadowOffsetY = 18; g.fillStyle = MINT; g.fillRect(-CW / 2, -CH / 2, CW, CH); g.restore(); checkArt(o); g.restore(); }
const type = (s, t, a, d) => s.slice(0, Math.round(s.length * prog(t, a, d)));
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .25)); g.save(); g.translate(x, y); g.scale(k, k); text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function pen(x, y) { g.save(); g.translate(x, y); g.rotate(.62); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 18; g.shadowOffsetX = 14; g.fillStyle = '#d9b45a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-13, -46); g.lineTo(13, -46); g.fill(); g.fillStyle = INK; g.fillRect(-19, -330, 38, 286); g.fillStyle = '#d9b45a'; g.fillRect(-19, -210, 38, 12); g.fillRect(10, -330, 7, 100); g.restore(); }
const full = { payee: 'Jim Carrey', date: 'Thanksgiving 1995', words: 'Ten million', memo: 'Acting services rendered', amount: '$10,000,000' };
function opener(t, o, k = 1) { // he looks over the top of the check
  rays(YOLK, '#ffbd0a', t); put(cut.premiere, 1.9 * k, 245, 250, 540, 595 - 5 * (k - 1)); check(540, 1238, 1.03, -.045, o);
}

const scenes = [
  [0, t => { // Jim Carrey was broke.
    opener(t, { big: '$10M' }, 1 + t * .008);
    line([['was', .8, onInk], ['broke', .9, onInk]], 540, 1510, 130, t, .36); // "Jim Carrey" is the payee on the check
    if (t > 1) note('Drawn check. Photo: 2008', 1840, { color: INK });
  }],
  [1.7, t => { // So he wrote himself a check for ten million dollars.
    const u = t - 1.7; fill(FOREST); g.globalAlpha = .28; guilloche(W, H, '#3f8a70', 60, 60, t * .4); g.globalAlpha = 1;
    line([['So', 1.72], ['he', 1.88], ['wrote', 1.95], ['himself', 2.16]], 540, 320, 108, t); line([['a', 2.5, { font: 'serif', k: 1.3, color: YOLK }], ['check', 2.6, { font: 'serif', k: 1.3, color: YOLK }]], 540, 470, 140, t, .2);
    const o = { payee: type('Jim Carrey', t, 1.7, .6), words: type('Ten million', t, 2.5, .8), amount: t > 3.14 ? '$10,000,000' : '' };
    check(540, 815, 1.02 + u * .01, -.03, o); const a = t < 2.4 ? prog(t, 1.7, .6) : prog(t, 2.5, .8); if (t < 3.4) pen(t < 2.4 ? 200 + 270 * a : 105 + 270 * a, t < 2.4 ? 772 : 855);
    if (t >= 3.14) slam(t < 3.44 ? '$10' : '$10,000,000', 540, 1290, 178, t, t < 3.44 ? 3.14 : 3.44, { color: YOLK });
    line([['for', 2.98, onCream], ['ten', 3.14, onCream], ['million', 3.44, onCream], ['dollars', 3.82, onCream]], 540, 1470, 92, t, .4);
  }],
  [4.75, t => { // For acting services rendered,
    const u = t - 4.75; rays(CORAL, '#e84322', t, 850); put(cut.madrid, 1.42 + u * .012, 480, 320, 560, 900); floor(1380, 1760);
    line([['For', 4.81]], 540, 285, 92, t); line([['acting', 4.93, it], ['services', 5.33, it], ['rendered', 5.84, it]], 540, 425, 90, t, .26);
    const k = out(prog(t, 4.95, .35)); g.save(); g.translate(540 + 1100 * (1 - k), 1370); g.rotate(-.035); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; g.fillStyle = MINT; g.fillRect(-485, -95, 970, 190); g.shadowBlur = 0; g.beginPath(); g.rect(-485, -95, 970, 190); g.clip(); g.drawImage(tone.paper, 0, 60, 1000, 190, -485, -95, 970, 190);
    text('FOR', -450, 38, 36, { font: 'mono', color: '#2b5a49' }); g.fillStyle = '#2b5a49'; g.fillRect(-360, 46, 810, 4); text(type(full.memo, t, 5.1, .95), -345, 32, 88, { font: 'serif', color: PEN }); g.restore();
    note('Carrey in 2008. Drawn check');
  }],
  [6.45, t => { // he told Oprah.
    const u = t - 6.45; rays('#24408f', '#2b4ba6', t, 900); put(cut.oprah, 1.95 + u * .03, 265, 330, 540, 1000); floor(1330, 1660);
    line([['he', 6.45], ['told', 6.62]], 540, 300, 104, t); note('The Oprah Winfrey Show, 1997', 1590, { color: PAPER, alpha: .95 });
    line([['Oprah', 6.88, onYolk]], 540, 1500, 150, t); note('Photo of Oprah Winfrey: 1997');
  }],
  [7.75, t => { // He dated it Thanksgiving, nineteen ninety-five.
    const u = t - 7.75; g.save(); g.scale(1.08 + u * .012, 1.08 + u * .012); fill(MINT); guilloche(W, H, 'rgba(66,140,108,.28)', 44, 52, 0); g.restore();
    line([['He', 7.81, dark], ['dated', 7.87, dark], ['it', 8.27, dark]], 540, 310, 112, t);
    text('Thanksgiving', 540, 560, 188, { font: 'serif', align: 'center', color: PEN, alpha: prog(t, 8.36, .08) }); g.fillStyle = '#2b5a49'; g.fillRect(90, 600, 900 * out(prog(t, 7.85, .4)), 5);
    if (t >= 9.31) slam(t < 9.75 ? '19' : '1995', t < 9.75 ? 310 : 540, 960, 410, t, t < 9.75 ? 9.31 : 9.75, { color: INK });
    const k = out(prog(t, 8.45, .4)); g.save(); g.translate(540, 1270 + 900 * (1 - k)); g.rotate(.02); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 30; g.fillStyle = CREAM; g.fillRect(-400, -230, 800, 470); g.shadowBlur = 0; g.fillStyle = CORAL; g.fillRect(-400, -230, 800, 84); text('November', 0, -172, 54, { font: 'bold', align: 'center' });
    for (let d = 1; d <= 30; d++) { const c = (d + 2) % 7, r = Math.floor((d + 2) / 7), x = -330 + c * 110, y = -92 + r * 72; if (d === 23) { const p = prog(t, 9.0, .3); g.strokeStyle = CORAL; g.lineWidth = 8; g.beginPath(); g.ellipse(x, y - 14, 46, 38, -.1, 0, Math.PI * 2 * p); g.stroke(); } text(String(d), x, y, 38, { font: 'bold', align: 'center', color: d === 23 ? CORAL : INK, alpha: d === 23 ? 1 : .55 }); } g.restore();
    note('Date as he told it. Drawn illustration', 1840, { color: INK });
  }],
  [10.8, t => { // And kept it in his wallet.
    const u = t - 10.8; rays(YOLK, '#ffbd0a', t, 1000);
    line([['And', 10.85, dark], ['kept', 11.02, dark], ['it', 11.34, dark]], 540, 320, 116, t); line([['in', 11.43, dark], ['his', 11.52, dark], ['wallet', 11.66, { font: 'serif', k: 1.4, color: '#7a2d0c' }]], 540, 470, 124, t, .28);
    const rr = (x, y, w, h, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, 46); g.fill(); };
    g.save(); g.translate(540, 1080); g.rotate(-.02); g.shadowColor = 'rgba(70,30,0,.45)'; g.shadowBlur = 50; g.shadowOffsetY = 26; rr(-460, -330, 920, 700, '#4a2612'); g.shadowBlur = 0; g.shadowOffsetY = 0; rr(-436, -306, 872, 400, '#321808');
    g.save(); g.translate(0, lerp(-330, 40, inout(prog(t, 11.1, .9)))); g.rotate(.015); g.scale(.82, .82); checkArt(full); g.restore();
    rr(-460, -60, 920, 430, LEATHER); g.strokeStyle = '#c98b55'; g.lineWidth = 5; g.setLineDash([20, 13]); g.beginPath(); g.roundRect(-434, -34, 868, 378, 30); g.stroke(); g.setLineDash([]); g.restore();
    note('Drawn illustration', 1840, { color: INK });
  }],
  [12.5, t => { // Where it slowly fell apart.
    const u = t - 12.5; fill('#1d110a'); const r = g.createRadialGradient(540, 960, 50, 540, 960, 1000); r.addColorStop(0, '#7a4524'); r.addColorStop(1, '#1d110a'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    line([['Where', 12.56], ['it', 12.65], ['slowly', 12.73, it]], 540, 330, 116, t); line([['fell', 13.18, { font: 'serif', k: 1.5, color: YOLK }], ['apart', 13.45, { font: 'serif', k: 1.5, color: YOLK }]], 540, 510, 140, t, .24);
    const e = .06 + .3 * prog(t, 12.5, .7) + 1.1 * out(prog(t, 13.18, 1.1)); g.save(); g.translate(540, 1070); g.rotate(-.05);
    tone.bits.forEach((b, i) => { const dx = b.cx - 500, dy = b.cy - 225, h = hash(i * 3 + 1) - .5; g.save(); g.translate(dx * (1 + e * .16) , dy * (1 + e * 1.05) + e * 70 * (hash(i + 5) - .3)); g.rotate(h * e * .62); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 22; g.shadowOffsetY = 12; g.drawImage(b.c, -b.cx, -b.cy); g.restore(); });
    for (let i = 0; i < 46; i++) { const p = Math.max(0, e - .3), x = (hash(i) - .5) * 1000, y = (hash(i + 60) - .5) * 420 + p * (180 + 260 * hash(i + 9)); if (p > hash(i + 30) * .6) { g.save(); g.translate(x, y); g.rotate(t * (hash(i + 2) - .5) * 4); g.fillStyle = i % 3 ? '#b9cbb0' : '#8fa98f'; const s = 7 + 15 * hash(i + 4); g.fillRect(-s / 2, -s / 3, s, s * .66); g.restore(); } }
    g.restore(); note('Drawn illustration');
  }],
  [14.5, t => { // Then, in one year: Ace Ventura, The Mask, and Dumb and Dumber.
    const u = t - 14.5; rays('#0e4d3a', '#0b4534', t, 900); line([['Then,', 14.56], ['in', 14.72], ['one', 14.8, { ...it, color: YOLK }], ['year', 15.07, { ...it, color: YOLK }]], 540, 310, 124, t);
    slam('1994', 540, 700, 430, t, 14.8, { color: YOLK }); put(cut.cannes, 2.5 + u * .02, 158, 42, 225, 760); floor(1530, 1770);
    [['Ace Ventura', 'February', 15.69, MINT], ['The Mask', 'July', 16.49, CREAM], ['Dumb and Dumber', 'December', 17.19, YOLK]].forEach(([s, m, t0, c], i) => { const k = out(prog(t, t0 - .04, .28)); if (!k) return; const x = 478 + 700 * (1 - k), y = 800 + i * 236;
      g.save(); g.translate(x, y); g.rotate([-.02, .015, -.012][i]); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 24; g.fillStyle = c; g.fillRect(0, 0, 545, 200); g.shadowBlur = 0; g.fillStyle = '#0d4836'; for (let q = 0; q < 6; q++) { g.beginPath(); g.arc(0, 20 + q * 32, 9, 0, 7); g.arc(545, 20 + q * 32, 9, 0, 7); g.fill(); }
      const z = Math.min(86, 86 * 465 / measure(s, 86, 'bold')); text(s, 272, 108, z, { font: 'bold', align: 'center', color: INK }); text(m + ' 1994', 272, 162, 34, { font: 'mono', align: 'center', color: '#3c4a44' }); g.restore(); });
    note('US release months. Photo of Carrey: Cannes, 2009');
  }],
  [18.25, t => { // And just before that date, he says,
    const z = inout(prog(t, 18.6, 1.0)), s = lerp(1.34, 2.0, z); g.save(); g.filter = 'brightness(1.3) contrast(1.15)'; pic(img.slab, s, lerp(960, 1365, z), lerp(720, 895, z), 540, 985); g.restore(); shade(0, 760, .95, 0); shade(1170, 1600, 0, .95); g.fillStyle = 'rgba(3,8,6,.95)'; g.fillRect(0, 1599, W, 330);
    line([['And', 18.31], ['just', 18.42], ['before', 18.69, { ...it, color: YOLK }]], 540, 320, 120, t); line([['that', 18.96], ['date,', 19.2]], 540, 455, 120, t);
    if (t > 19.45) frame(100, 835, 890, 330, prog(t, 19.45, .4), YOLK);
    line([['he', 19.45, onYolk], ['says,', 19.56, onYolk]], 540, 1400, 124, t, .42); note('His Hollywood cement block, dated Nov 2, 1995', 1500, { alpha: .95 }); note("Grauman's Chinese Theatre");
  }],
  [20.3, t => { // he found out he was making ten million dollars.
    const u = t - 20.3, hit = t >= 21.53; rays(hit ? CORAL : MINT, hit ? '#e84322' : '#bfdcc4', t, 900); const c = hit ? PAPER : INK;
    line([['he', 20.36, { color: c }], ['found', 20.45, { color: c }], ['out', 20.78, { color: c }]], 540, 300, 110, t); line([['he', 20.96, { color: c }], ['was', 21.05, { color: c }], ['making', 21.19, { color: c }]], 540, 420, 110, t);
    put(cut.premiere, 1.3 + u * .012, 245, 250, 540, 830); floor(1220, 1385);
    if (hit) { const k = out(prog(t, 21.53, .3)); g.save(); g.translate(540, 1335); g.rotate(-.03); g.scale(1.2 - .2 * k, 1.2 - .2 * k); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; g.fillStyle = CREAM; g.fillRect(-500, -150, 1000, 215); g.shadowBlur = 0; text('$10,000,000', 0, 28, 178, { font: 'bold', align: 'center', color: INK }); g.restore(); }
    line([['ten', 21.53, onYolk], ['million', 21.78, onYolk], ['dollars', 22.2, onYolk]], 540, 1510, 100, t, .42); if (hit) note('By his own account', 1595, { alpha: .95 }); note('Photo: 2008');
  }],
  [23.25, t => { // The directors of Dumb and Dumber put his pay at seven.
    const u = t - 23.25, hit = t >= 25.45; fill('#040404'); g.save(); g.filter = 'brightness(1.25)'; pic(img.paris, .86 + u * .01, 800, 560, 560, 815); g.restore(); shade(0, 560, .9, 0); g.fillStyle = 'rgba(3,8,6,0)'; shade(980, 1300, 0, 1); g.fillStyle = 'rgb(3,8,6)'; g.fillRect(0, 1299, W, 700);
    line([['The', 23.31], ['directors', 23.37, { ...it, color: YOLK }], ['of', 23.91]], 540, 300, 112, t); line([['Dumb', 24.01], ['and', 24.3], ['Dumber', 24.44]], 540, 420, 112, t);
    const col = (x, lab, s, t0, c, hot) => { const p = out(prog(t, t0, .3)); if (!p) return; g.save(); g.globalAlpha = p; g.fillStyle = c; g.fillRect(x, 1075 + 60 * (1 - p), 460, 400); text(lab, x + 230, 1140 + 60 * (1 - p), 40, { font: 'bold', align: 'center', color: INK }); text(s, x + 230, 1385 + 60 * (1 - p), hot ? 215 : 165, { font: 'bold', align: 'center', color: INK }); g.restore(); };
    col(60, 'He says', '$10M', 23.7, MINT); col(560, 'Directors say', '$7M', 25.45, YOLK, true);
    if (!hit) line([['put', 24.76, onInk], ['his', 24.99, onInk], ['pay', 25.13, onInk], ['at', 25.35, onInk]], 790, 1290, 78, t, .3);
    note('Reported pay. Peter Farrelly, 2014 interview', 1540, { alpha: .9 }); note('Photo: Paris, 2010');
  }],
  [27, t => { // Still. What would you write on yours?
    const u = t - 27; opener(t, { payee: 'You', amount: Math.floor(t * 3) % 2 ? '$' : '$ |' }, 1.004 + u * .004);
    line([['Still.', 27.06, onInk]], t < 27.44 ? 540 : OFF, 1500, 110, t); line([['What', 27.47, onInk], ['would', 27.61, onInk], ['you', 27.72, onInk], ['write', 27.84, onInk]], t >= 27.44 && t < 28.04 ? 540 : OFF, 1500, 98, t, .4); line([['on', 28.04, onInk], ['yours?', 28.2, onInk]], t >= 28.04 ? 540 : OFF, 1500, 130, t, .38);
    note('Drawn check. Photo: 2008', 1840, { color: INK });
  }],
];
// Page tear: the old scene rips down the middle and both halves slide away.
const torn = [1.7, 4.75, 7.75, 12.5, 14.5, 18.25, 23.25, 27];
scenes.forEach((s, i) => { const [t0, fn] = s, prev = i && scenes[i - 1][1]; if (!torn.includes(t0)) return;
  s[1] = t => { fn(t); const p = prog(t, t0, .32); if (p >= 1) return; const old = layer(); drawTo(old, () => prev(t0 - .001)); const e = p * p * (3 - 2 * p);
    for (const side of [-1, 1]) for (const edge of [1, 0]) { g.save(); g.translate(side * e * 760, e * 60); g.rotate(side * e * .12); g.beginPath(); g.moveTo(side < 0 ? 0 : W, -40);
      for (let y = -40; y <= H + 40; y += 32) g.lineTo(540 + (hash(y + i * 7) - .5) * 60 + (y - 960) * .12 + (edge ? -side * (14 + 16 * hash(y * 3 + side)) : 0), y); g.lineTo(side < 0 ? 0 : W, H + 40); g.closePath();
      if (edge) { g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; g.fillStyle = '#fffdf6'; g.fill(); } else { g.clip(); g.drawImage(old, 0, 0); } g.restore(); } };
});
const enter = {}, hits = [], bright = [0, 4.75, 7.75, 10.8, 20.3, 27];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['slab', 'paris'].map(k => get(k, `photos/${k}.jpg`)), ...['premiere', 'madrid', 'cannes', 'oprah'].map(k => get(k, `photos/${k}.webp`))]);
  for (const [k, r] of [['premiere', 9], ['madrid', 10], ['cannes', 6], ['oprah', 9]]) cut[k] = sticker(img[k], r);
  tone.paper = drawTo(layer(CW, CH), () => { g.fillStyle = MINT; g.fillRect(0, 0, CW, CH); guilloche(CW, CH, 'rgba(66,140,108,.30)'); g.strokeStyle = '#2b5a49'; g.lineWidth = 5; g.strokeRect(14, 14, CW - 28, CH - 28); g.lineWidth = 1.5; g.strokeRect(24, 24, CW - 48, CH - 48); });
  // Worn check: stained, then torn along its folds into 4 x 3 ragged pieces.
  const worn = drawTo(layer(CW, CH), () => { g.save(); g.translate(CW / 2, CH / 2); checkArt(full); g.restore(); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#e2cf9c'; g.fillRect(0, 0, CW, CH); for (let i = 0; i < 12; i++) { const x = hash(i) * CW, y = hash(i + 20) * CH, r = 60 + 110 * hash(i + 40), q = g.createRadialGradient(x, y, 5, x, y, r); q.addColorStop(0, 'rgba(150,100,45,.35)'); q.addColorStop(1, 'rgba(150,100,45,0)'); g.fillStyle = q; g.fillRect(0, 0, CW, CH); } g.globalCompositeOperation = 'source-over'; });
  const jag = (a, b, s) => { const n = 12, r = []; for (let i = 0; i <= n; i++) { const k = i / n, w = i && i < n ? (hash(s * 13 + i) - .5) * 26 : 0; r.push(a[0] === b[0] ? [a[0] + w, lerp(a[1], b[1], k)] : [lerp(a[0], b[0], k), a[1] + w]); } return r; };
  tone.bits = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x0 = c * 250, x1 = x0 + 250, y0 = r * 150, y1 = y0 + 150, path = [...jag([x0, y0], [x1, y0], r * 4 + c + 1), ...jag([x1, y0], [x1, y1], 50 + r * 5 + c + 1), ...jag([x0, y1], [x1, y1], (r + 1) * 4 + c + 1).reverse(), ...jag([x0, y0], [x0, y1], 50 + r * 5 + c).reverse()];
    tone.bits.push({ cx: x0 + 125, cy: y0 + 75, c: drawTo(layer(CW, CH), () => { g.beginPath(); path.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.save(); g.clip(); g.drawImage(worn, 0, 0); g.restore(); g.strokeStyle = 'rgba(255,250,232,.9)'; g.lineWidth = 4; g.stroke(); }) }); }
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
