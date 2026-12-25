// "The $245M hole": 30.5 s vertical Short. Words are timed to the recorded voice (words.json).
// Shorts buttons cover the bottom and lower right, so key text stays above y = 1520.
const DUR = 30.5, FPS = 24, SKY = '#35aee8', SKY2 = '#b9ecff', SOIL = '#3a2114', DARK = '#170b06', FLAG = '#ff2f1f', SUN = '#ffd21f', NIGHT = '#1b1046';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK }, ink = { color: INK }, OFF = -2000;

function ramp(y0, y1, a, b) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, a); r.addColorStop(1, b); return r; }
function note(s, y = 1580, o = {}) { text(s, 540, y, 30, { font: 'mono', align: 'center', alpha: .85, ...o }); }
function credit(s, o = {}) { text(s, 540, 1845, 24, { font: 'mono', align: 'center', alpha: .7, ...o }); }
// Cut-out with its bottom edge on y: centre x, height h.
function stand(m, x, y, h, o = {}) { const w = h * m.width / m.height; g.save(); if (o.rot) { g.translate(x, y); g.rotate(o.rot); g.translate(-x, -y); } g.shadowColor = o.shadow || 'rgba(0,0,0,.35)'; g.shadowBlur = 45; g.imageSmoothingQuality = 'high'; g.drawImage(m, x - w / 2, y - h, w, h); g.restore(); }
function slab(s, x, y, size, c, rot = 0, color = PAPER, k = 1) { const w = measure(s, size, 'bold'); g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-w / 2 - size * .14 + 14, -size * .86 + 14, w + size * .28, size * 1.08); g.fillStyle = c; g.fillRect(-w / 2 - size * .14, -size * .86, w + size * .28, size * 1.08); text(s, 0, 0, size, { font: 'bold', align: 'center', color }); g.restore(); }
const pop = (t, t0) => 1.25 - .25 * out(prog(t, t0, .25));
function sky(t) { g.fillStyle = ramp(0, 1500, SKY, SKY2); g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 5; i++) { const x = (hash(i) * 1500 + t * (14 + i * 5)) % 1500 - 260, y = 160 + i * 190; for (let j = 0; j < 7; j++) g.fillRect(x + hash(i * 9 + j) * 150, y + j * 16, 90 + hash(i * 5 + j) * 170, 16); } }
function soil(y, h = 2600) { g.drawImage(tone.soil, 0, 0, W, h, 0, y, W, h); g.fillStyle = '#4fa83a'; g.fillRect(0, y - 16, W, 26); g.fillStyle = '#7ccb52'; for (let x = 0; x < W; x += 20) g.fillRect(x, y - 16 - hash(x) * 22, 11, 26); }
function shaft(x, y, w, d) { if (d <= 0) return; g.fillStyle = DARK; g.beginPath(); g.moveTo(x, y - 18); for (let i = 0; i <= d; i += 30) g.lineTo(x + (hash(i) - .5) * 16, y + Math.min(i, d)); g.lineTo(x, y + d); g.lineTo(x + w, y + d); for (let i = Math.floor(d / 30) * 30; i >= 0; i -= 30) g.lineTo(x + w + (hash(i + 7) - .5) * 16, y + i); g.lineTo(x + w, y - 18); g.fill(); }
function crumbs(x, y, w, t, n = 16) { for (let i = 0; i < n; i++) { const p = (t * 1.1 + hash(i)) % 1; square(x + (hash(i + 30) - .5) * w * (1 + p), y - 260 * p * (1.3 - p * 1.5) * (1 + hash(i + 50)), 8 + hash(i + 70) * 16, ['#8a5a34', '#5c3820', '#b27a48'][i % 3]); } }
function rays(t, c, a, y = 900) { g.save(); g.translate(540, y); g.rotate(t * .12); g.fillStyle = c; g.globalAlpha = a; for (let i = 0; i < 14; i++) { g.rotate(Math.PI / 7); g.beginPath(); g.moveTo(0, 0); g.lineTo(1500, -160); g.lineTo(1500, 160); g.fill(); } g.restore(); }
// A bucketful of earth falls past the camera; the cut hides behind it.
function dirt(t, t0) { const p = prog(t, t0 - .21, .42); if (p <= 0 || p >= 1) return; const y = lerp(-2500, H + 260, p); for (let x = 0; x < W; x += 60) { const j = hash(x + 3) * 220; g.drawImage(tone.soil, x, j, 60, 2240, x, y + j, 61, 2240); } for (let i = 0; i < 40; i++) square(hash(i) * W, y + 2240 + 40 + hash(i + 90) * 320, 14 + hash(i + 40) * 34, '#5c3820'); }

const list = [
  [0, t => { // Tom Cruise's latest movie
    sky(t); rays(0, '#ffffff', .16, 850); g.filter = 'contrast(1.1) saturate(1.12)'; stand(img.open, 540, 1600, 1385 + t * 14); g.filter = 'none';
    soil(1500); 
    g.save(); g.shadowColor = 'rgba(0,40,70,.55)'; g.shadowBlur = 18; line([['Tom', -.2], ['Cruise’s', -.2], ['latest', -.2], ['movie', -.2]], 500, 205, 82, t, .28); g.restore();
    slab('−$245M?', 540, 1430, 238 + t * 3, FLAG, -.035); credit('Photo (2026): Kevin Paul, CC BY 4.0');
  }],
  [1.86, t => { // could lose two hundred and forty-five million dollars.
    const v = 245 * inout(prog(t, 2.3, 1.55)), PX = 5.2, cam = lerp(0, 1000, inout(prog(t, 2.45, 1.4))), y0 = 1010 - cam; sky(t); soil(y0); shaft(330, y0, 420, v * PX);
    if (y0 > -200) { const r = Math.sin(t * 9) * .018; stand(img.digger, 380, y0 + 62 + Math.abs(Math.sin(t * 9)) * 26, 660, { rot: r }); }
    if (v > 1 && v < 244.5) crumbs(540, y0 + v * PX, 300, t);
    for (let m = 0; m <= 250; m += 25) { const y = y0 + m * PX; if (y > 420 && y < 1700 && m) { g.fillStyle = PAPER; g.fillRect(760, y - 3, 50, 6); text('−$' + m + 'M', 830, y + 15, 44, { font: 'mono', alpha: m <= v ? 1 : .35 }); } }
    line([['could', 1.8, { ...it, box: INK, color: SUN }], ['lose', 2.02, { box: INK }]], 540, 330, 150, t, .3);
    if (t > 2.3) slab('−$' + Math.round(v) + 'M', 540, 790, 236, FLAG, -.02, PAPER, t > 3.81 ? pop(t, 3.81) : 1);
    line([['million', 3.81, wb], ['dollars', 4.2, wb]], 395, 1000, 98, t, .4);
    if (t > 3.95) { note('Variety’s estimate, not a final figure', 1440); }
  }],
  [5, t => { // It's called Digger.
    const u = t - 5; fill('#ff7a1a'); rays(t, '#ffb000', .5, 1000); line([['It’s', 5.06, ink], ['called', 5.19, ink]], 540, 320, 120, t);
    if (t >= 5.5) { const k = pop(t, 5.5); g.save(); g.translate(540, 780); g.scale(k, k); text('Digger', 0, 0, 370, { font: 'serif', align: 'center', color: INK }); g.restore(); }
    stand(img.digger, 470 + 900 * (1 - out(prog(t, 5, .4))), 1560 + Math.abs(Math.sin(t * 9)) * 14, 720 + u * 20, { rot: Math.sin(t * 9) * .012 }); credit('Stock photo, not from the film', { color: INK });
  }],
  [6.25, t => { // It opened to just eight million in the US and Canada.
    const u = t - 6.25; fill('#0b0304'); const z = 1.5 + u * .05; g.drawImage(img.seats, 540 - 700 * z, 1920 - img.seats.height * z * .98, img.seats.width * z, img.seats.height * z); g.fillStyle = ramp(500, 1300, 'rgba(11,3,4,1)', 'rgba(11,3,4,.1)'); g.fillRect(0, 0, W, 1300);
    line([['It', 6.29], ['opened', 6.4], ['to', 6.75], ['just', 6.81, { ...it, color: SUN }]], 540, 330, 112, t);
    if (t >= 7.1) { const k = pop(t, 7.1); g.save(); g.translate(540, 800); g.scale(k, k); g.shadowColor = FLAG; g.shadowBlur = 60; text('$8M', 0, 0, 430, { font: 'bold', align: 'center' }); g.restore(); }
    line([['in', 7.75, wb], ['the', 7.88, wb], ['US', 7.96, wb]], 540, 1010, 104, t, .4); line([['and', 8.57, wb], ['Canada', 8.69, wb]], 540, 1150, 104, t, .4); if (t > 7.3) slab('Opening weekend', 540, 1290, 50, INK); credit('Stock photo');
  }],
  [9.5, t => { // Variety says it cost up to a hundred and eighty million to make. Before marketing.
    const mk = t >= 13.17; fill('#f4e3c1'); g.strokeStyle = 'rgba(58,33,20,.14)'; g.lineWidth = 3; for (let y = 100; y < H; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const base = 1500, bh = 41, x = 560, w = 440; stand(img.wave, 290 - 600 * (1 - out(prog(t, 9.5, .45))), base + 12, 860, {}); soil(base);
    const n = Math.floor(18 * prog(t, 10.4, 1.5)); for (let i = 0; i < n; i++) { const p = out(prog(t, 10.4 + i * 1.5 / 18, .2)); g.globalAlpha = p; g.fillStyle = i % 2 ? '#1f8a5b' : '#27a06b'; g.fillRect(x + (hash(i) - .5) * 14, base - 16 - (i + 1) * bh - 160 * (1 - p), w, bh - 5); g.globalAlpha = 1; }
    line([['Variety', 9.56, ink], ['says', 10.07, ink], ['it', 10.29, ink], ['cost', 10.37, ink]], mk ? OFF : 540, 300, 100, t, .3); line([['up', 10.68, ink], ['to', 10.81, ink]], mk ? OFF : 270, 455, 100, t);
    if (t >= 11.95 && !mk) slab('$180M', 700, 560, 175, '#1f8a5b', .03, PAPER, pop(t, 11.95));
    line([['to', 12.34, ink], ['make', 12.44, ink]], mk ? OFF : 700, 710, 100, t);
    if (mk) { line([['Before', 13.17, { ...it, color: FLAG }], ['marketing', 13.43, ink]], 540, 310, 128, t, .26); const p = prog(t, 13.17, .4), y = 420; g.save(); g.setLineDash([26, 16]); g.lineDashOffset = -t * 60; g.strokeStyle = FLAG; g.lineWidth = 8; g.globalAlpha = p; g.strokeRect(x, y, w, base - 16 - 18 * bh - y - 14); g.restore(); if (p > .4) { text('+ ads', x + w / 2, 600, 110, { font: 'bold', align: 'center', color: FLAG }); text('not included', x + w / 2, 672, 40, { font: 'mono', align: 'center', color: FLAG }); } }
    note('Reported budget: $160M to $180M', 1600); credit('Photo (2025): Jonas Schneider, CC BY-SA 4.0');
  }],
  [14.25, t => { // Worldwide,
    fill('#0c3f8c'); const R = 520, cy = 1010; g.fillStyle = '#1557b8'; g.beginPath(); g.arc(540, cy, R, 0, 7); g.fill(); g.strokeStyle = 'rgba(185,236,255,.6)'; g.lineWidth = 4;
    for (let i = 0; i < 8; i++) { const a = ((i / 8 + t * .12) % 1) * Math.PI; g.beginPath(); g.ellipse(540, cy, Math.abs(Math.cos(a)) * R, R, 0, 0, 7); g.stroke(); } for (let j = -3; j <= 3; j++) { const y = cy + j * 130, r = Math.sqrt(R * R - (j * 130) ** 2); g.beginPath(); g.moveTo(540 - r, y); g.lineTo(540 + r, y); g.stroke(); }
    stand(img.fans, 520, 1500, 1120 + (t - 14.25) * 30, { shadow: '#04152f' }); g.fillStyle = '#06224f'; g.fillRect(0, 1490, W, 430); line([['Worldwide', 14.31, { font: 'bold' }]], 540, 330, 170, t); note('Photo from 2025', 1580); credit('Photo: Lee Jeong Woo / Ministry of Culture (KR), CC BY-SA 2.0');
  }],
  [14.95, t => { // it sold about fifty million in tickets.
    const y0 = 640, k = 4.6, D = 180 * k; sky(t); soil(y0); shaft(250, y0, 580, D);
    line([['it', 14.95, ink], ['sold', 15.06, ink], ['about', 15.42, ink]], 540, 300, 116, t);
    if (t > 15.6) slab('$50M', 540, 520, 210, '#1f8a5b', -.02, PAPER, pop(t, 15.6));
    const f = 50 * k * out(prog(t, 15.5, 1)); g.fillStyle = '#27a06b'; g.fillRect(258, y0 + D - f, 564, f); g.save(); g.beginPath(); g.rect(258, y0 + D - f, 564, f); g.clip(); for (let i = 0; i < 40; i++) { const X = 270 + (i % 8) * 70, Y = y0 + D - 40 - Math.floor(i / 8) * 52; g.fillStyle = (i + Math.floor(i / 8)) % 2 ? '#f4e3c1' : SUN; g.fillRect(X, Y, 58, 34); g.fillStyle = '#27a06b'; g.fillRect(X + 40, Y, 4, 34); } g.restore();
    stroke([[855, y0], [855, y0 + D]], prog(t, 14.95, .4), PAPER, 6); text('$180M', 875, y0 + D / 2 - 10, 58, { font: 'bold' }); text('to make', 875, y0 + D / 2 + 45, 42, { font: 'bold' });
    line([['in', 16.42, wb], ['tickets', 16.55, wb]], 540, 1100, 124, t, .4); note('Worldwide ticket sales, shared with theaters', 1560);
  }],
  [17.5, t => { // That's the studio's loss, not his.
    const u = t - 17.5; fill('#12b886'); rays(t, '#7af0c4', .35, 1000); stand(img.laugh, 640 + 900 * (1 - out(prog(t, 17.5, .4))), 1500, 930 + u * 16); g.fillStyle = '#08694b'; g.fillRect(0, 1490, W, 430);
    line([['That’s', 17.56, ink], ['the', 17.74, ink], ['studio’s', 17.81, wb], ['loss', 18.36, ink]], 540, 310, 104, t, .3);
    if (t >= 18.73) slab('not his', 320, 505, 165, INK, -.06, SUN, pop(t, 18.73)); if (t > 18) note('Studio: Warner Bros.', 1580); credit('Photo (2024): US Navy, public domain');
  }],
  [19.6, t => { // And Deadline's estimate was lower. A hundred and fifty.
    const y0 = 600, k = 3.3; sky(t); soil(y0); [[110, 245, 'Variety', 19.6], [610, 150, 'Deadline', 21.6]].forEach(([x, v, s, a], i) => { const e = v * k * inout(prog(t, a, .5)); shaft(x, y0, 360, e); text(s, x + 180, y0 - 60, 74, { font: 'bold', align: 'center', color: INK, alpha: i ? prog(t, 19.77, .15) : 1 });
      if (e > 200) slab('$' + v + 'M', x + 180, y0 + e - 70, 116, i ? '#1f6fd6' : FLAG, 0, PAPER, i ? pop(t, 21.95) : 1); if (e > 5 && t < a + .5) crumbs(x + 180, y0 + e, 240, t, 12); });
    line([['And', 19.61, ink], ['Deadline’s', 19.77, ink]], 540, 230, 104, t); line([['estimate', 20.33, ink], ['was', 20.75, ink], ['lower', 20.97, { ...it, color: '#b3150a' }]], 540, 355, 104, t); note('Both are estimates, from October 2026', 1530);
    if (t < 21.6) for (let i = 0; i < 1; i++) text('?', 790, y0 + 330, 300, { font: 'num', align: 'center', alpha: .35 + .35 * (Math.floor(t * 5) % 2) });
    line([['a', 21.75], ['hundred', 21.8], ['and', 22.21], ['fifty', 22.33]], 790, 1250, 58, t, .26);
  }],
  [23, t => { // But here's the twist.
    const u = t - 23; fill(NIGHT); g.save(); g.globalAlpha = .95; const z = 1.02 + u * .04; g.drawImage(tone.bw, 540 - 640 * z, 1000 - 960 * z, 1280 * z, 1921 * z); g.restore(); g.fillStyle = ramp(1050, 1560, 'rgba(27,16,70,0)', 'rgba(27,16,70,1)'); g.fillRect(0, 1050, W, 870);
    line([['But', 23.06], ['here’s', 23.15], ['the', 23.45]], 540, 1300, 112, t); if (t >= 23.5) { g.save(); g.translate(540, 1500); g.rotate(-.12 * out(prog(t, 23.55, .5))); text('twist', 0, 0, 250 * pop(t, 23.5), { font: 'serif', align: 'center', color: SUN }); g.restore(); } credit('Photo (2025): Gabriel Hutchinson, CC BY-SA 4.0');
  }],
  [24.35, t => { // Cruise just got a Golden Globe nomination for it.
    const u = t - 24.35; g.fillStyle = ramp(0, H, '#3a1a86', NIGHT); g.fillRect(0, 0, W, H); rays(t, SUN, .28, 900); for (let i = 0; i < 46; i++) { const p = (hash(i) + t * (.1 + hash(i + 5) * .14)) % 1; square(hash(i + 11) * W, p * 1500, 6 + hash(i + 21) * 14, i % 3 ? SUN : PAPER); }
    stand(img.gold, 540, 1420, 1010 + u * 18, { shadow: '#0a0424' }); g.fillStyle = ramp(1080, 1330, 'rgba(27,16,70,0)', 'rgba(27,16,70,1)'); g.fillRect(0, 1080, W, 840);
    line([['Cruise', 24.4], ['just', 24.79], ['got', 24.98], ['a', 25.16]], 540, 310, 116, t);
    if (t >= 25.21) { const k = pop(t, 25.21); g.save(); g.translate(540, 1290); g.scale(k, k); text(t >= 25.7 ? 'Golden Globe' : 'Golden', 0, 0, 215, { font: 'serif', align: 'center', color: SUN }); g.restore(); } line([['nomination', 26.06, { box: SUN, color: INK, font: 'bold' }], ['for', 26.65], ['it', 26.93]], 540, 1435, 112, t);
    if (t > 26.2) note('Best Actor, Musical or Comedy', 1540); credit('Photo (2026): Luis Ochea, CC BY-SA 4.0');
  }],
  [27.5, t => { // So, flop? Or future classic?
    const c = t >= 28.38, m = 540; g.fillStyle = SKY; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.moveTo(m + 60, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(m - 60, H); g.fill(); g.clip(); fill(c ? SUN : '#8a6d00'); if (c) rays(t, '#fff3b0', .5, 950); g.restore();
    stand(img.sydney, 590, 1310, 850 + (t - 27.5) * 9); soil(1290); 
    line([['So,', 27.56, ink]], 265, 250, 100, t); if (t >= 27.78) slab('Flop?', 265, 430, 150, FLAG, -.06, PAPER, pop(t, 27.78)); if (t < 28.38) return;
    line([['or', 28.38, ink]], 830, 390, 110, t); if (t >= 28.48) { slab('Future', 540, 1390, 170, INK, .02, SUN, pop(t, 28.48)); if (t >= 28.87) slab('classic?', 540, 1570, 170, INK, .02, SUN, pop(t, 28.87)); } credit('Photo (2023): Eva Rinaldi, CC BY-SA 2.0');
  }],
];
const cuts = [5, 9.5, 17.5, 27.5], scenes = list.map(([s, f]) => [s, t => { f(t); }]);
const base = render; render = t => { base(t); g = main; cuts.forEach(c => dirt(t, c)); };
const enter = { 6.25: ['blocks', .25], 14.25: ['threshold', .3], 19.6: ['blocks', .25], 23: ['threshold', .3] };
const hits = [3.81, 7.1, 11.95, 18.73, 25.21], bright = [0, 1.86, 5, 9.5, 14.95, 17.5, 19.6, 27.5];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, ext) => { const im = new Image(); im.src = `photos/${id}.${ext}`; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['open', 'gold', 'wave', 'fans', 'laugh', 'sydney', 'digger'].map(k => get(k, 'webp')), get('seats', 'jpg'), get('bw', 'jpg')]);
  tone.soil = drawTo(layer(W, 2600), () => { // layered earth, drawn once
    const c = ['#6b4023', '#5a341c', '#4a2a17', '#3d2213', '#321a0f', '#27140b']; for (let y = 0; y < 2600; y += 20) for (let x = 0; x < W; x += 20) { const b = clamp((y + 40 * Math.sin(x * .008 + y * .002) + 50 * (hash(x + y * 3) - .5)) / 300, 0, 5); g.fillStyle = c[Math.floor(b)]; g.fillRect(x, y, 20, 20); }
    for (let i = 0; i < 260; i++) { g.fillStyle = ['rgba(255,225,180,.16)', 'rgba(0,0,0,.22)', 'rgba(210,150,100,.25)'][i % 3]; const s = 10 + hash(i + 3) * 34; g.fillRect(hash(i) * W, hash(i + 500) * 2600, s, s * .7); } });
  const b = layer(img.bw.width, img.bw.height), q = b.getContext('2d'); q.drawImage(img.bw, 0, 0); const d = q.getImageData(0, 0, b.width, b.height), lo2 = hex(NIGHT), hi2 = hex('#ffe9a8'); for (let i = 0; i < d.data.length; i += 4) { const l = clamp(d.data[i] / 255 * 1.1); for (let k = 0; k < 3; k++) d.data[i + k] = lerp(lo2[k], hi2[k], l); } q.putImageData(d, 0, 0); tone.bw = b;
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
