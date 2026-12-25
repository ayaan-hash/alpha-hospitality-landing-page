// "Obsession": 29 s vertical Short. Look: an obsession board. Blood red, bone paper, blackletter, one red thread.
// Cuts sit on a 120 BPM grid, words on the recorded voice (words.json). Key text stays above y = 1520.
const DUR = 29, FPS = 24, BLOOD = '#b0101c', DEEP = '#1c0307', BONE = '#f2e8d8', LAMP = '#ffcf6b', BLUSH = '#ff8d84', DIM = '#6b5f55';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: BONE, color: INK }, bb = { box: INK, color: BONE }, rb = { box: BLOOD, color: BONE }, bone = { color: BONE }, ink = { color: INK }, OFF = -2000;

function pic(m, scale, fx, fy, sx = 540, sy = 960) { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); }
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, c = '12,2,4') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0 + 1); }
function lamp(c, x, y, r1, base = DEEP) { fill(base); const r = g.createRadialGradient(x, y, 20, x, y, r1); r.addColorStop(0, c); r.addColorStop(1, base); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 31 : 24, { font: 'mono', align: 'center', alpha: .75, color: BONE, ...o }); }
function centre(s, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.25 - .25 * out(prog(t, t0, .28)); g.save(); g.translate(o.x || 540, y); g.rotate(o.rot || 0); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 55; } text(s, 0, 0, size, { font: 'bold', align: 'center', color: BONE, ...o }); g.restore(); }
// A person or object rising into place: centre x, bottom y, width w.
function rise(m, x, y, w, t, t0, o = {}) { const p = out(prog(t, t0, .45)); if (t < t0) return; const h = w * m.height / m.width; g.save(); g.shadowColor = o.shadow || 'rgba(0,0,0,.65)'; g.shadowBlur = 50; g.imageSmoothingQuality = 'high'; g.translate(x, y + (o.from ?? 260) * (1 - p)); g.rotate(o.rot || 0); g.drawImage(m, -w / 2, -h, w, h); g.restore(); }
// The red thread: sags between two pins, drawn up to p.
function thread(x0, y0, x1, y1, sag, p, c = '#e2202c') {
  if (p <= 0) return; const pts = []; for (let i = 0; i <= 40; i++) { const k = i / 40; pts.push([lerp(x0, x1, k), lerp(y0, y1, k) + sag * 4 * k * (1 - k)]); }
  g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 8; g.shadowOffsetY = 8; g.lineCap = g.lineJoin = 'round'; stroke(pts, p, c, 8); g.restore(); pin(x0, y0); if (p >= 1) pin(x1, y1);
}
function pin(x, y) { g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 10; g.shadowOffsetY = 8; g.fillStyle = '#e2202c'; g.beginPath(); g.arc(x, y, 17, 0, 7); g.fill(); g.restore(); g.fillStyle = 'rgba(255,255,255,.65)'; g.beginPath(); g.arc(x - 5, y - 6, 5, 0, 7); g.fill(); }
// The title written over and over, like someone who can't stop.
function scrawl(t, c, alpha, speed = 40) { for (let r = 0; r < 14; r++) text('Obsession Obsession Obsession Obsession', -240 - hash(r) * 260 + (r % 2 ? 1 : -1) * ((t * speed) % 200), 120 + r * 142, 170, { font: 'serif', color: c, alpha: alpha * (.55 + .45 * hash(r + 3)) }); }
function paper(t) { fill(BONE); g.strokeStyle = 'rgba(120,90,60,.16)'; g.lineWidth = 2; for (let y = 60; y < H; y += 74) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } g.strokeStyle = 'rgba(176,16,28,.25)'; g.beginPath(); g.moveTo(44, 0); g.lineTo(44, H); g.stroke(); }
function round(x, y, w, h, r, c) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
function play(x, y, s, c = BLOOD) { round(x - s, y - s * .7, s * 2, s * 1.4, s * .34, c); g.fillStyle = BONE; g.beginPath(); g.moveTo(x - s * .28, y - s * .36); g.lineTo(x + s * .42, y); g.lineTo(x - s * .28, y + s * .36); g.fill(); }
function player(x, y, w, h, p, fn) { // generic video player
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 50; g.shadowOffsetY = 20; round(x, y, w, h + 74, 26, '#0c0a0b'); g.restore();
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, [26, 26, 0, 0]); g.clip(); fn(); g.restore();
  g.fillStyle = 'rgba(242,232,216,.3)'; g.fillRect(x + 34, y + h + 32, w - 68, 10); g.fillStyle = '#e2202c'; g.fillRect(x + 34, y + h + 32, (w - 68) * p, 10); g.beginPath(); g.arc(x + 34 + (w - 68) * p, y + h + 37, 15, 0, 7); g.fill();
}
function stamp(s, x, y, size, rot, t, t0, c = BLOOD, back) {
  if (t < t0) return; const k = 1.9 - .9 * out(prog(t, t0, .16)), w = measure(s, size, 'bold'); g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k);
  if (back) { g.fillStyle = back; g.fillRect(-w / 2 - size * .24, -size * .92, w + size * .48, size * 1.18); } g.strokeStyle = c; g.lineWidth = size * .07; g.strokeRect(-w / 2 - size * .24, -size * .92, w + size * .48, size * 1.18); text(s, 0, 0, size, { font: 'bold', align: 'center', color: c }); g.restore();
}

const scenes = [
  [0, t => { // This movie cost less than one million dollars. It made over five hundred million.
    paper(t); const base = 1400, k = inout(prog(t, 2.8, .55)), hit = t >= 3.25;
    if (k < .3) line([['This', -.2, ink], ['movie', -.2, ink], ['cost', -.2, ink]], 540, 330, 112, t); if (k < .3) line([['less', .95, bb], ['than', 1.26, bb], ['one', 1.39, bb], ['million', 1.7, bb]], 540, 470, 88, t, .4);
    text('COST', 70, 1050, 40, { font: 'mono', color: DIM }); text('under', 70, 1130, 76, { font: 'bold', color: INK }); text('$1M', 58, 1330, 232, { font: 'bold', color: INK });
    g.fillStyle = '#e2202c'; g.fillRect(70, base - 2, 400, 3); text('this line', 70, base + 56, 38, { font: 'mono', color: BLOOD });
    // The big bar. When the second number lands, it swallows the screen.
    const x = lerp(520, 0, k), y = lerp(620 - t * 12, 0, k), w = lerp(490, W, k), h = lerp(base, H, k) - y; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    pic(tone.crowdRed, lerp(.76, 1.64, k) + t * .008, 1330, 0, x + w / 2, y); shade(y, y + 520, .75, 0, '60,2,8');
    if (hit) centre('$500M+', 690, 256, t, 3.25, { glow: '#ff2a2a' }); const m = img.barker26, bw = lerp(560, 960, k); g.save(); g.shadowColor = 'rgba(20,0,3,.8)'; g.shadowBlur = 60; g.drawImage(m, x + w / 2 - bw * .5 + 100 * k, lerp(890, 760, k), bw, bw * m.height / m.width); g.restore(); g.restore();
    if (k < .5) { text('MADE', 765, y + 74, 40, { font: 'mono', color: BONE, align: 'center' }); text('$500M+', 765, y + 194, 116, { font: 'bold', color: BONE, align: 'center' }); if (k < .01) text('Bars drawn to scale', 765, base + 56, 34, { font: 'mono', color: DIM, align: 'center' }); }
    if (k > .97) { shade(1330, 1600, 0, .82); shade(1601, 1920, .82, .97); } if (k > .6) { line([['It', 2.97], ['made', 3.08], ['over', 3.25]], 540, 360, 120, t); line([['five', 3.44, wb], ['hundred', 3.91, wb], ['million', 4.23, wb]], 540, 1500, 110, t, .42); if (t > 3.6) note('Worldwide ticket sales', 1590, { alpha: 1 }); }
    note(k < .5 ? 'Audience: stock photo. Portrait: JoshPopov, CC BY-SA 4.0' : 'Portrait: JoshPopov, CC BY-SA 4.0', 1840, { color: k < .5 ? DIM : BONE });
  }],
  [5, t => { // It's called Obsession. Its director started on YouTube.
    const u = t - 5;
    if (t < 6.25) { lamp('#7a0a14', 540, 900, 1100, '#0c0103'); scrawl(t, '#e2202c', .42, 60); shade(560, 800, 0, .9, '20,1,4'); g.fillStyle = 'rgba(20,1,4,.9)'; g.fillRect(0, 800, W, 260); shade(1060, 1300, .9, 0, '20,1,4');
      line([['It\'s', 5.0, wb], ['called', 5.19, wb]], 540, 420, 116, t, .42); centre('Obsession', 1000, 226 + u * 8, t, 5.42, { font: 'goth', glow: '#ff2a2a' }); return; }
    if (t < 7.41) { fill(BLOOD); scrawl(t, '#5c060d', .8, 60); rise(img.barker26, 570, 1960, 1020 + (t - 6.25) * 26, t, 6.2, { from: 90 }); shade(1230, 1700, 0, .96); g.fillStyle = 'rgba(12,2,4,.96)'; g.fillRect(0, 1700, W, 220);
      line([['Its', 6.3, wb], ['director', 6.62, wb]], 540, 400, 124, t, .42); decode('Curry Barker', 540 - measure('Curry Barker', 124, 'bold') / 2, 1440, 124, t, 6.3, .25, { font: 'bold', color: BONE }); note('Writer and director', 1505, { alpha: .95 }); note('Photo: JoshPopov, CC BY-SA 4.0'); return; }
    paper(t); const e = out(prog(t, 7.35, .35)), y = 640 + 120 * (1 - e); player(80, y, 920, 600, .12 + (t - 7.41) * .12, () => { g.fillStyle = BLOOD; g.fillRect(0, y, W, 600); g.save(); g.beginPath(); g.rect(0, y, W, 600); g.clip(); for (let i = 0; i < 9; i++) { g.save(); g.translate(540, y + 380); g.rotate(i * .7 + t * .15); g.fillStyle = 'rgba(70,4,10,.45)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(1200, -170); g.lineTo(1200, 170); g.fill(); g.restore(); } g.restore(); pic(img.duo2, .86, 246, 727, 755, y + 608); pic(img.duo1, .86, 200, 695, 330, y + 608); });
    line([['started', 7.0, ink], ['on', 7.41, ink]], 540, 360, 120, t); line([['YouTube', 7.5, { ...rb, font: 'bold' }]], 540, 530, 140, t); if (t > 7.6) play(540, y + 545, 78 * out(prog(t, 7.6, .2)));
    text('that\'s a bad idea', 540, 1440, 104, { font: 'serif', color: INK, align: 'center' }); note('His comedy channel with Cooper Tomlinson', 1505, { color: DIM, alpha: 1 }); note('Photos: Kevin Payravi, CC BY-SA 4.0', 1840, { color: DIM, alpha: 1 });
  }],
  [8.5, t => { // His first feature cost eight hundred dollars. He put it online for free.
    const u = t - 8.5;
    if (t < 11) { lamp('#8a4a12', 540, 980, 900, '#070302'); for (let y = (t * 60) % 9 - 9; y < H; y += 9) { g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, y, W, 3); }
      centre('$800', 755, 400, t, 9.66, { color: LAMP, glow: '#ff8a1e' }); rise(img.cam, 560, 1440, 590 + u * 14, t, 8.45, { from: 60, rot: -.05 + u * .012 }); shade(1350, 1920, 0, .92, '7,3,2');
      corners(70, 210, 940, 1330, BONE, 70); if (Math.floor(t * 2.5) % 2 === 0) { g.fillStyle = '#ff2b2b'; g.beginPath(); g.arc(122, 262, 14, 0, 7); g.fill(); } text('REC', 150, 276, 40, { font: 'mono', color: BONE }); const s = Math.floor(u * 24); text(`00:00:0${Math.floor(s / 24)}:${String(s % 24).padStart(2, '0')}`, 965, 276, 40, { font: 'mono', color: BONE, align: 'right' });
      line([['His', 8.5, wb], ['first', 8.69, wb], ['feature', 8.98, wb], ['cost', 9.34, wb]], 540, 420, 92, t, .42);
      note('Milk & Serial (2024)', 1505, { alpha: 1 }); note('Not his camera. Photo: Ignat Gorazd, CC BY-SA 2.0'); return; }
    paper(t); const e = out(prog(t, 10.9, .35)), y = 640 + 90 * (1 - e); player(80, y, 920, 600, clamp(.02 + (t - 11) * .42), () => { g.save(); const r = g.createRadialGradient(540, y + 300, 20, 540, y + 300, 620); r.addColorStop(0, '#9a5416'); r.addColorStop(1, '#0a0402'); g.fillStyle = r; g.fillRect(0, y, W, 600); pic(img.cam, .56, 461, 547, 540, y + 310); g.restore(); });
    line([['He', 11, ink], ['put', 11.27, ink], ['it', 11.42, ink]], 540, 360, 120, t); line([['online', 11.51, bb], ['for', 12.02, bb]], 540, 520, 128, t, .42); if (t < 12.1) play(540, y + 300, 110 + 8 * Math.sin(t * 14));
    stamp('FREE', 540, y + 390, 250, -.1, t, 12.1, '#e2202c', BONE); text('Milk & Serial', 540, 1440, 104, { font: 'serif', color: INK, align: 'center' }); note('62 minutes, released free on YouTube', 1505, { color: DIM, alpha: 1 }); note('Photo: Ignat Gorazd, CC BY-SA 2.0', 1840, { color: DIM, alpha: 1 });
  }],
  [13, t => { // Then he made Obsession, for about seven hundred and fifty thousand.
    const u = t - 13, hit = t >= 14.7; if (hit) { fill(BLOOD); scrawl(t, '#6d0810', .7, 30); } else lamp('#5e0911', 540, 800, 1100, '#0c0103');
    if (!hit) centre('Obsession', 780, 230, t, 13.4, { font: 'goth', glow: '#ff2a2a' }); else centre('$750K', 815, 335, t, 14.7, { glow: '#4a0208' });
    rise(img.century, 520, 1960, 960 + u * 20, t, 12.95, { from: 90 }); shade(1250, 1700, 0, .97); g.fillStyle = 'rgba(12,2,4,.97)'; g.fillRect(0, 1700, W, 220);
    line([['Then', 13], ['he', 13.16], ['made', 13.23]], hit ? OFF : 540, 360, 120, t); line([['for', 14.35], ['about', 14.5, { ...it, color: LAMP }]], 540, 485, 116, t);
    line([['seven', 14.81, wb], ['hundred', 15.17, wb]], t < 15.55 ? 540 : OFF, 1440, 116, t, .42); line([['and', 15.55, wb], ['fifty', 15.71, wb], ['thousand', 16.01, wb]], 540, 1440, 110, t, .42);
    if (hit) note('Reported budget to make it, before marketing', 1530, { alpha: .95 }); note('Photo: Nguyk, CC BY-SA 4.0');
  }],
  [17, t => { // A studio bought it for around fifteen million.
    const u = t - 17; paper(t); line([['A', 17, ink], ['studio', 17.09, ink], ['bought', 17.55, { ...it, color: BLOOD }], ['it', 17.94, ink]], 540, 350, 108, t); line([['for', 18.02, ink], ['around', 18.22, ink]], 540, 480, 108, t);
    g.save(); g.translate(540, 880); g.rotate(-.018 + u * .004); g.shadowColor = 'rgba(40,10,5,.5)'; g.shadowBlur = 45; g.shadowOffsetY = 22; g.fillStyle = '#fffaf0'; g.fillRect(-485, -325, 970, 650); g.shadowColor = 'transparent'; g.beginPath(); g.rect(-460, -300, 920, 600); g.clip(); const r = g.createRadialGradient(0, -40, 40, 0, 0, 620); r.addColorStop(0, '#8e0f1a'); r.addColorStop(1, '#23040a'); g.fillStyle = r; g.fillRect(-460, -300, 920, 600); const z = .8 + u * .012; g.imageSmoothingQuality = 'high'; g.drawImage(img.cast, -608 * z, -262, 1217 * z, 740 * z); g.restore();
    thread(110, 590, 970, 575, 46, out(prog(t, 17.05, .5))); stamp('SOLD', 540, 1190, 190, -.09, t, 17.63, '#e2202c', BONE);
    centre('~$15M', 1485, 235, t, 18.4, { color: BLOOD });
    note('To Focus Features, after its Toronto premiere', 1570, { color: DIM, alpha: 1 }); note('Obsession team, Toronto 2025. Photo: Kevin Payravi, CC BY-SA 4.0', 1840, { color: DIM, alpha: 1 });
  }],
  [19.75, t => { // And its second weekend was even bigger than its first. That almost never happens.
    const u = t - 19.75, base = 1390;
    if (t < 22.85) { lamp('#6d0a13', 640, 1000, 1000, '#0f0204'); line([['And', 19.75], ['its', 19.9], ['second', 20.04, { ...it, color: LAMP }], ['weekend', 20.41]], 540, 340, 91, t); line([['was', 20.86, wb], ['even', 21.08, wb], ['bigger', 21.44, rb]], t < 21.75 ? 540 : OFF, 480, 104, t, .42); line([['than', 21.7, wb], ['its', 21.89, wb], ['first', 22.03, wb]], 540, 480, 104, t, .42);
      const bar = (x, v, lab, src, fx, t0, hot) => { const h = v * 31 * (.12 + .88 * out(prog(t, t0, .55))), y = base - h; g.save(); g.beginPath(); g.rect(x, y, 420, h); g.clip(); pic(src, .92, fx, 640, x + 210, 1090); shade(base - 300, base, 0, .88); g.restore(); if (hot) frame(x, y, 420, h, prog(t, 20.5, .5), BONE); text(`$${v}M`, x + 210, base - 40, 104, { font: 'bold', align: 'center', color: BONE }); text(lab, x + 210, base + 66, 46, { font: 'bold', align: 'center', color: BONE }); };
      bar(80, 17.2, '1st weekend', tone.seatsDim, 560, 19.7); bar(580, 22.4, '2nd weekend', img.seats, 600, 19.7, true); thread(290, base - 17.2 * 31, 790, base - 22.4 * 31, 60, out(prog(t, 21.05, .4)));
      centre('+30%', 780, 190, t, 21.44, { x: 285, color: LAMP, glow: '#ff7a1e' }); note('US and Canada, Friday to Sunday', 1520, { alpha: .95 }); note('Audience: stock photo'); return; }
    fill('#080304'); const v = t - 22.85; pic(tone.crowdFade, 1.32 + v * .035, 1240, 300, 560, 1130); shade(1300, 1920, 0, .95, '8,3,4'); line([['That', 22.85], ['almost', 23.08]], 540, 400, 130, t); centre('never', 700, 420, t, 23.46, { font: 'serif', color: BLUSH, glow: '#e2202c' }); line([['happens', 23.77, wb]], 540, 1470, 128, t); note('Stock photo');
  }],
  [24.75, t => { // Eight hundred dollars, to five hundred million.
    const u = t - 24.75, hit = t >= 26.1; if (hit) { fill(BLOOD); scrawl(t, '#7d0913', .75, 30); } else lamp('#6b3a10', 300, 700, 900, '#0c0103');
    line([['Eight', 24.75, wb], ['hundred', 24.95, wb], ['dollars', 25.32, wb]], hit ? OFF : 540, 380, 104, t, .42); line([['to', 26.02, wb], ['five', 26.13, wb], ['hundred', 26.55, wb], ['million', 26.89, wb]], hit ? 540 : OFF, 380, 92, t, .42);
    centre('$800', hit ? 660 : 700, hit ? 105 : 330, t, 24.75, { x: hit ? 180 : 540, color: LAMP, glow: '#ff8a1e' }); if (hit) centre('$500M+', 660, 186, t, 26.1, { x: 692, glow: '#4a0208' });
    rise(img.peace, 560, 1830, 960 + u * 14, t, 24.7, { from: 80 }); shade(1080, 1720, 0, .97); g.fillStyle = 'rgba(12,2,4,.97)'; g.fillRect(0, 1720, W, 200);
    if (hit) { const a = prog(t, 26.5, .3); text('first feature', 180, 726, 30, { font: 'mono', align: 'center', color: BONE, alpha: a }); text('Obsession, box office', 692, 726, 30, { font: 'mono', align: 'center', color: BONE, alpha: a }); thread(180, 510, 692, 470, 30, out(prog(t, 26.1, .4)), INK); }
    if (t > 25.2) { line([['Curry Barker', 25.2, { ...bb, font: 'bold' }]], 540, 1460, 108, t); note('Cost to make, then ticket sales. Not profit.', 1545, { alpha: .95 * prog(t, 26.9, .3) }); } note('Photo: Kevin Payravi, CC BY-SA 4.0');
  }],
];
const enter = { 5: ['threshold', .3], 8.5: ['threshold', .3], 13: ['threshold', .35], 17: ['blocks', .25], 19.75: ['threshold', .3], 24.75: ['threshold', .35] };
const hits = [3.25, 5.42, 9.66, 12.1, 14.7, 17.63, 21.44, 26.1], bright = [17];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['crowd', 'seats'].map(k => get(k, `photos/${k}.jpg`)), ...['barker26', 'century', 'peace', 'cast', 'duo1', 'duo2', 'cam'].map(k => get(k, `photos/${k}.webp`))]);
  tone.crowdRed = duo(img.crowd, '#2a0308', '#ff5148', 1.25, .02); tone.seatsDim = duo(img.seats, '#120305', '#b98a80', 1.1, 0);
  const f = layer(img.crowd.width, img.crowd.height), q = f.getContext('2d'); q.drawImage(img.crowd, 0, 0); q.globalCompositeOperation = 'destination-in'; const r = q.createLinearGradient(0, 0, 0, 260); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, '#000'); q.fillStyle = r; q.fillRect(0, 0, f.width, f.height); tone.crowdFade = f;
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
