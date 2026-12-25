// "One person made this": 25.5 s vertical Short. Look: a printed seed catalogue. Warm paper, sunrise colours, cards and labels.
// Word times come from words.json. Shorts buttons cover the bottom and lower right, so key text stays between y = 200 and 1520.
const DUR = 25.5, FPS = 24, SOIL = '#2c1a10', CREAM = '#fbf1d9', SUN = '#ff9a2e', GOLD = '#ffcf4a', LEAF = '#2f7d3b', BERRY = '#c5304a', SKY = '#2c86c4', PLUMB = '#7a4a9e';
const A = layer(), B = layer(), img = {}, tone = {};
const lab = { box: CREAM, color: SOIL }, dk = { box: SOIL, color: CREAM }, ink = { color: SOIL }, si = { font: 'serif', k: 1.2 };

function pic(m, scale, fx, fy, sx = 540, sy = 960, alpha = 1) { // image point (fx, fy) sits at screen point (sx, sy)
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function shade(y0, y1, a0, a1, c = '28,14,6') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function note(s, y = 1840, o = {}) { g.save(); if (o.color !== SOIL) { g.shadowColor = 'rgba(20,8,0,.9)'; g.shadowBlur = 12; } text(s, 540, y, y < 1800 ? 31 : 24, { font: 'mono', align: 'center', alpha: .85, ...o }); g.restore(); }
function fit(s, w, font) { return 100 * w / measure(s, 100, font); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function rays(t, x, y, c, a = .35, n = 14) { // slow turning sunbeams
  g.save(); g.translate(x, y); g.rotate(t * .06); g.fillStyle = c; g.globalAlpha *= a;
  for (let i = 0; i < n; i++) { g.rotate(Math.PI * 2 / n); g.beginPath(); g.moveTo(0, 0); g.lineTo(2300, -230); g.lineTo(2300, 230); g.fill(); } g.restore();
}
function sky(top, low) { const r = g.createLinearGradient(0, 0, 0, 1300); r.addColorStop(0, top); r.addColorStop(1, low); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function paper(t, c = CREAM) { g.fillStyle = c; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(120,80,30,.13)'; g.lineWidth = 2; for (let y = 30 + (t * 10) % 60; y < H; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } }
function round(x, y, w, h, r, c) { g.beginPath(); g.roundRect(x, y, w, h, r); if (c) { g.fillStyle = c; g.fill(); } }
function barone(cx, top, h, o = {}) { // top of the cap at `top`
  const m = img.barone, w = h * m.width / m.height; g.save(); g.imageSmoothingQuality = 'high'; if (o.shadow !== 0) { g.shadowColor = o.shadow || 'rgba(60,25,0,.45)'; g.shadowBlur = 50; g.shadowOffsetY = 14; }
  g.drawImage(m, cx - w * .5, top - h * .04, w, h); g.restore();
}
function sprout(x, y, s, c = LEAF) { // two leaves on a stem
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 50); g.quadraticCurveTo(4, 20, 0, -8); g.stroke();
  for (const d of [-1, 1]) { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(d * 12, -44, d * 48, -46, d * 62, -40); g.bezierCurveTo(d * 58, -6, d * 26, 8, 0, 0); g.fill(); } g.restore();
}
const COLS = [BERRY, SKY, LEAF, '#e07a12', PLUMB];
function packet(x, y, w, i) { // one copy sold, drawn as a seed packet standing on its base point
  const h = w * 1.32; g.save(); g.translate(x, y); g.rotate((hash(i) - .5) * .16); round(-w / 2, -h, w, h, w * .06, CREAM); g.fillStyle = COLS[i % 5]; g.fillRect(-w / 2, -h * .9, w, h * .2); g.fillRect(-w / 2, -h * .1, w, h * .05); sprout(0, -h * .36, w / 190, COLS[i % 5]); g.restore();
}
function landscape(t, sx = 0) { // drawn sunrise over a real photo of crop rows
  sky('#ff8f2b', '#ffd873'); rays(t, 540, 960, '#fff0b8', .4); const s = 1.4 + t * .012; g.drawImage(tone.rows, 540 + sx - 1000 * s, 960 - 820 * s, 2400 * s, 1600 * s);
}
const PK = []; for (let r = 0; r < 9; r++) { const n = 4 + r; for (let c = 0; c < n; c++) PK.push([r, c, n]); }
const MILES = [[2016.27, 1, '1M'], [2020.07, 10, '10M'], [2022.2, 20, '20M'], [2024.15, 30, '30M'], [2024.96, 41, '41M'], [2026.15, 50, '50M']];
const JOBS = [['Artist', BERRY, 9.53], ['Programmer', SKY, 10.07], ['Writer', LEAF, 10.79], ['Composer', '#e07a12', 11.91]];

function motif(i, t) { // what each job makes, drawn behind the face in a 480 x 500 card
  g.save(); g.strokeStyle = g.fillStyle = 'rgba(255,246,222,.5)'; g.lineCap = 'round'; const u = Math.max(0, t - JOBS[i][2]), p = prog(u, 0, .6);
  if (i === 0) { g.lineWidth = 44; g.globalAlpha = .8; const pts = []; for (let k = 0; k <= 40; k++) pts.push([30 + k * 10.5, 210 + Math.sin(k * .78) * 130]); g.lineJoin = 'round'; stroke(pts, p, 'rgba(255,214,120,.75)', 44); }
  if (i === 1) for (let r = 0; r < 11; r++) for (let c = 0, x = 30 + (r % 4) * 34; c < 4; c++) { const w = 40 + hash(r * 9 + c) * 90; if (r * 4 + c < 44 * p) round(x, 34 + r * 38, w, 15, 7, c % 3 ? 'rgba(255,246,222,.45)' : 'rgba(255,207,74,.85)'); x += w + 16; }
  if (i === 2) for (let r = 0; r < 8; r++) { const pts = []; for (let k = 0; k <= 60; k++) pts.push([24 + k * 7.2, 62 + r * 52 + Math.sin(k * 1.5 + r) * (9 + 9 * hash(k + r * 70))]); stroke(pts, clamp(p * 8 - r), 'rgba(255,246,222,.6)', 5); }
  if (i === 3) { for (let r = 0; r < 5; r++) stroke([[0, 90 + r * 44], [480, 90 + r * 44]], p, 'rgba(255,246,222,.6)', 5); [[60, 222], [130, 134], [350, 178], [425, 90]].forEach(([x, y], k) => { if (p < k / 5) return; y += Math.sin(t * 7 + k) * 7; g.fillStyle = CREAM; g.beginPath(); g.ellipse(x, y, 27, 20, -.35, 0, 7); g.fill(); g.fillRect(x + 20, y - 112, 7, 110); }); }
  g.restore();
}
function card(i, t) { // 480 x 500 job card at the origin; blank until its word is spoken
  const [name, col, t0] = JOBS[i], on = t >= t0; g.save(); g.shadowColor = 'rgba(70,35,0,.35)'; g.shadowBlur = 28; g.shadowOffsetY = 12; round(0, 0, 480, 500, 22, on ? col : '#ead9b4'); g.restore();
  g.save(); g.beginPath(); g.roundRect(0, 0, 480, 500, 22); g.clip();
  if (on) { motif(i, t); barone(240, 58 + 60 * (1 - out(prog(t, t0, .25))), 1010); g.fillStyle = CREAM; g.fillRect(0, 398, 480, 102); text(name, 240, 470, 66, { font: 'bold', color: col, align: 'center' }); }
  else { g.globalAlpha = .55; g.drawImage(tone.shape, 240 - 1010 * img.barone.width / img.barone.height / 2, 58 - 1010 * .04, 1010 * img.barone.width / img.barone.height, 1010); g.fillStyle = '#ead9b4'; g.globalAlpha = 1; g.fillRect(0, 398, 480, 102); }
  g.restore();
}
function cv(w, t, full = 1) { // an invented CV page, centred on the origin
  const h = w * 1.36, x = -w / 2, y = -h / 2, u = w / 640; round(x, y, w, h, 6, '#fffdf6'); g.save(); g.translate(x, y); g.scale(u, u);
  text('CV', 50, 130, 120, { font: 'bold', color: SOIL }); g.fillStyle = BERRY; g.fillRect(50, 158, 540, 8); text('Skills', 50, 236, 50, { font: 'serif', color: BERRY });
  const s = 'C# programming'; text(s.slice(0, Math.floor(s.length * full)), 50, 306, 58, { font: 'bold', color: SOIL }); if (full < 1 && t * 4 % 1 < .6) { g.fillStyle = BERRY; g.fillRect(56 + measure(s.slice(0, Math.floor(s.length * full)), 58, 'bold'), 258, 6, 56); }
  text('Projects', 50, 412, 50, { font: 'serif', color: BERRY }); text('One small farm game', 50, 482, 54, { font: 'bold', color: SOIL }); text('Experience', 50, 588, 50, { font: 'serif', color: BERRY });
  for (let i = 0; i < 5; i++) round(50, 622 + i * 40, 540 - hash(i + 3) * 190, 15, 7, '#d9ceb6'); g.restore();
}
function poly(p, c) { g.fillStyle = c; g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.fill(); }
function plane(x, y, a, s) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.shadowColor = 'rgba(80,30,0,.35)'; g.shadowBlur = 26; g.shadowOffsetY = 18; poly([[190, 0], [-150, -118], [-92, -6]], '#fffdf6'); g.shadowColor = 'transparent'; poly([[190, 0], [-92, -6], [-112, 62]], '#cdbf9f'); poly([[190, 0], [-70, 2], [-150, 104]], '#f3e8cd'); g.restore(); }
const PATH = [[540, 900], [740, 865], [860, 945], [700, 995], [330, 830], [250, 800]];
function along(p) { // smooth point and heading on the flight path
  const n = PATH.length - 1, at = q => { const f = clamp(q) * n, i = Math.min(n - 1, Math.floor(f)), u = f - i, P = k => PATH[clamp(k, 0, n)]; return [0, 1].map(d => { const [a, b, c, e] = [P(i - 1)[d], P(i)[d], P(i + 1)[d], P(i + 2)[d]]; return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - e) * u * u + (3 * b - a - 3 * c + e) * u ** 3); }); };
  const a = at(p - .01), b = at(p + .01); return [...at(p), Math.atan2(b[1] - a[1], b[0] - a[0])];
}

const scenes = [
  [0, t => { // One person made this game. It sold fifty million copies.
    landscape(t); const hit = t >= 2.41;
    if (t < 1.92) {
      text('1', 285, 1290, 1010, { font: 'bold', align: 'center', color: CREAM }); barone(700, 640 - t * 8, 1500);
      const w = [['One', .06], ['person', .29], ['made', .68], ['this', .98], ['game', 1.15]], now = w.filter(q => q[1] <= t + .06).pop(); // readable from the very first frame
      line([['One', -1, now?.[0] === 'One' ? { ...dk, font: 'bold' } : { ...ink, font: 'bold' }], ['person', -1, now?.[0] === 'person' ? { ...dk, font: 'bold' } : { ...ink, font: 'bold' }]], 540, 330, 150, t);
      line(['made', 'this', 'game'].map(s => [s, -1, now?.[0] === s ? dk : ink]), 540, 480, 122, t);
    } else {
      const n = hit ? Math.round(50e6 * out(prog(t, 2.41, .75))) : 1, s = n.toLocaleString('en-US');
      PK.forEach(([r, c, m], i) => { const d = r / 8, y = 1010 + d * d * 760 + d * 60, w = 62 + d * 150, p = out(prog(t, 2.41 + r * .09 + hash(i) * .12, .22)); if (p) packet(540 + (c - (m - 1) / 2) * w * 1.16, y + 30 * (1 - p), w * p, i); });
      line([['It', 1.92, ink], ['sold', 2.05, ink]], 540, 330, 130, t);
      if (hit) slam(s, 540, 570, fit('50,000,000', 960, 'bold'), t, 2.41, { color: SOIL }); else text('1', 540, 570, 230, { font: 'bold', align: 'center', color: SOIL });
      line([['copies', 3.26, { font: 'serif', color: BERRY }]], 540, 735, 205, t); barone(540, 840, 1240);
    }
    note('Photo: Treefort Music Fest, CC BY 2.0', 1880, { color: CREAM, alpha: .9 });
  }],
  [4.25, t => { // It's called Stardew Valley. A quiet little game about running a farm.
    if (t < 6.04) {
      const u = t - 4.25, s = 1.5 + u * .02, hy = 1190, fx = lerp(960, 1420, inout(prog(t, 4.25, 1.75))), up = out(prog(t, 4.62, .55)), up2 = out(prog(t, 5.08, .5));
      pic(img.sunrise, s, fx, 815, 540, hy); shade(0, 1200, .8, .12, '150,45,10');
      g.save(); g.beginPath(); g.rect(0, 0, W, hy - 20); g.clip(); const a = fit('Stardew', 930, 'serif'), b = fit('Valley', 700, 'serif'); g.shadowColor = 'rgba(90,25,0,.75)'; g.shadowBlur = 45;
      text('Stardew', 540, 620 + 900 * (1 - up), a, { font: 'serif', align: 'center', color: CREAM }); text('Valley', 540, 910 + 700 * (1 - up2), b, { font: 'serif', align: 'center', color: GOLD }); g.restore();
      line([["It's", 4.31], ['called', 4.45]], 540, 300, 116, t); note('Stock photo of a real farm', 1840); return;
    }
    if (t < 7.21) { const u = t - 6.04; pic(img.plant, 1.5 + u * .06, 1130, 690, 540, 1020); shade(0, 900, .85, 0); line([['A', 6.04], ['quiet', 6.1, { ...si, color: GOLD }]], 540, 360, 190, t, .26); line([['little', 6.57], ['game', 6.81]], 540, 530, 150, t); note('Stock photo'); return; }
    const u = t - 7.21; pic(img.barn, 1.3 + u * .05, 1430, 760, 540, 975); shade(0, 760, .7, 0); shade(1300, 1920, 0, .7);
    line([['about', 7.21, lab], ['running', 7.48, lab]], 540, 370, 122, t, .42); line([['a', 7.8, { font: 'serif' }], ['farm', 7.83, { font: 'serif', color: GOLD }]], 540, 585, 235, t, .2); note('Stock photo');
  }],
  [8.75, t => { // Eric Barone drew it. Coded it. Wrote the story. And even the music.
    if (t < 9.53) { const u = t - 8.75; sky('#ffb93b', '#ffe08c'); rays(t, 540, 1000, '#fff6d8', .5); text('Eric', 540, 470, fit('Eric', 560, 'bold'), { font: 'bold', align: 'center', color: BERRY }); slam('Barone', 540, 800, fit('Barone', 960, 'bold'), t, 9.0, { color: BERRY }); barone(540, 765 + 260 * (1 - out(prog(t, 8.75, .3))) - u * 14, 1450); note('Photo: Treefort Music Fest, CC BY 2.0', 1840, { color: CREAM, alpha: .95 }); return; }
    paper(t);
    if (t < 10.07) line([['drew', 9.53, { ...si, color: BERRY }], ['it', 9.84, ink]], 540, 350, 150, t);
    else if (t < 10.79) line([['Coded', 10.07, { ...si, color: SKY }], ['it', 10.45, ink]], 540, 350, 150, t);
    else if (t < 11.76) line([['Wrote', 10.79, { ...si, color: LEAF }], ['the', 11.01, ink], ['story', 11.11, ink]], 540, 350, 135, t);
    else line([['And', 11.76, ink], ['even', 11.91, ink], ['the', 12.23, ink], ['music', 12.29, { ...si, color: '#d06a06' }]], 540, 350, 108, t, .26);
    for (let i = 0; i < 4; i++) { const k = t >= JOBS[i][2] ? 1 + .09 * (1 - out(prog(t, JOBS[i][2], .3))) : 1, x = 45 + (i % 2) * 510, y = 445 + (i > 1) * 535; g.save(); g.translate(x + 240, y + 250); g.rotate([-.012, .01, .012, -.01][i]); g.scale(k, k); g.translate(-240, -250); card(i, t); g.restore(); }
    if (t > 12.29) note('The original 2016 game', 1580, { color: SOIL, alpha: .8 }); note('Photo: Treefort Music Fest, CC BY 2.0', 1840, { color: SOIL });
  }],
  [13.25, t => { // It took more than four years.
    const seas = [['Winter', 'winter', '#3f82b5', 640, 420], ['Spring', 'plant', '#6fae4c', 1130, 690], ['Summer', 'summer', '#e9a91f', 560, 380], ['Fall', 'autumn', '#cf5a28', 520, 400]], n = 16, f = clamp((t - 13.3) / 1.3) * n, i = Math.min(n, Math.floor(f));
    const pg = j => { // calendar page j, centred on the origin
      const s = seas[j % 4], y = 2012 + Math.floor(j / 4), last = j === n; round(-400, -500, 800, 1000, 14, CREAM); g.save(); g.beginPath(); g.rect(-370, -470, 740, 430); g.clip(); const m = img[last ? 'winter' : s[1]], sc = 1000 / m.width * 1.05; pic(m, sc, m.width * .52, m.height * .45, 0, -255); g.restore();
      text(String(last ? 2016 : y), 0, 215, 300, { font: 'bold', align: 'center', color: SOIL }); text(last ? 'February' : s[0], 0, 390, 165, { font: 'serif', align: 'center', color: last ? BERRY : s[2] }); };
    const c = i === n ? BERRY : seas[i % 4][2]; g.fillStyle = c; g.fillRect(0, 0, W, H); rays(t, 540, 1040, '#fff', .13);
    g.save(); g.shadowColor = 'rgba(40,15,0,.4)'; g.shadowBlur = 50; g.shadowOffsetY = 24; g.translate(540, 1035); round(-392, -488, 800, 1000, 14, '#e8d8b2'); g.restore();
    g.save(); g.translate(540, 1035); pg(i); g.restore();
    for (let j = Math.max(0, i - 5); j < i; j++) { const p = i === n ? clamp((n - j) / 5 + (t - 14.6) * 3) : (f - j) / 5, d = j % 2 ? 1 : -1; if (p >= 1) continue; g.save(); g.translate(540 + d * 1500 * Math.pow(p, .8), 1035 - 500 * Math.sin(p * 1.9) + 300 * p * p); g.rotate(d * p * 1.7); const k = 1 - .5 * out(p); g.scale(k * Math.cos(p * 1.1), k); g.shadowColor = 'rgba(40,15,0,.3)'; g.shadowBlur = 30; pg(j); g.restore(); }
    for (const x of [300, 540, 780]) { round(x - 11, 500, 22, 76, 11, SOIL); }
    line([['It', 13.31, lab], ['took', 13.41, lab], ['more', 13.62, lab]], 540, 290, 116, t, .42); line([['than', 13.88, lab], ['four', 14.07, { ...dk, font: 'bold' }], ['years', 14.4, { ...dk, font: 'bold' }]], 540, 435, 116, t, .42); note('Stock photos');
  }],
  [15.25, t => { // He started it partly to practise coding, so he could get a job.
    if (t < 16.42) { const u = t - 15.25; fill('#33251f'); pic(img.laptop, 1.05 + u * .04, 800, 820, 600, 1180); g.fillStyle = '#33251f'; g.fillRect(0, 0, W, 331); shade(330, 960, 1, 0, '51,37,31'); shade(1350, 1920, 0, .85, '51,37,31'); line([['He', 15.31], ['started', 15.38], ['it', 15.78]], 540, 340, 130, t); line([['partly', 15.92, { font: 'serif', color: GOLD }]], 540, 500, 170, t); note('Eric Barone in 2019. Photo: Treefort Music Fest, CC BY 2.0'); return; }
    if (t < 17.81) { const u = t - 16.42; fill('#0c1a14'); pic(tone.code, 1.8 + u * .05, 640, 540, 540, 970); shade(0, 1000, 1, .1, '8,20,14'); shade(1300, 1920, 0, .9, '8,20,14'); line([['to', 16.42], ['practise', 16.54, { font: 'serif', k: 1.2, color: GOLD }]], 540, 360, 160, t, .26); slam('coding', 540, 640, fit('coding', 900, 'bold'), t, 17.01, { color: CREAM }); note('Stock photo of code'); return; }
    paper(t, '#f2c14e'); rays(t, 540, 1050, '#ffe49a', .45); const k = out(prog(t, 17.81, .4)); g.save(); g.translate(540, 1080 + 420 * (1 - k)); g.rotate(-.035 + (t - 17.81) * .01); g.shadowColor = 'rgba(80,40,0,.45)'; g.shadowBlur = 50; g.shadowOffsetY = 22; round(-330, -449, 660, 898, 6, '#fff'); g.shadowColor = 'transparent'; cv(660, t, prog(t, 18.0, .5)); g.restore();
    line([['so', 17.81, ink], ['he', 17.97, ink], ['could', 18.08, ink], ['get', 18.21, ink]], 540, 330, 122, t); line([['a', 18.35, { ...dk, font: 'bold' }], ['job', 18.4, { ...dk, font: 'bold' }]], 540, 510, 165, t, .36); if (k > .97) note('Illustration, not his real CV', 1620, { color: SOIL, alpha: .85 });
  }],
  [19.5, t => { // Ten years later, people are still buying it.
    if (t < 20.54) { const u = t - 19.5; g.fillStyle = LEAF; g.fillRect(0, 0, W, H); rays(t, 540, 1050, '#8fd07a', .25); const y = Math.round(lerp(2016, 2026, inout(prog(t, 19.56, .8)))); g.save(); g.translate(540, 1130); g.rotate(-.02); g.shadowColor = 'rgba(0,30,5,.5)'; g.shadowBlur = 50; round(-500, -395, 1000, 790, 10, CREAM); g.shadowColor = 'transparent'; g.beginPath(); g.rect(-475, -370, 950, 740); g.clip(); pic(img.booth, .69 + u * .03, 720, 550, 0, 0); g.restore();
      line([['Ten', 19.56], ['years', 19.77], ['later', 20.05, { ...si, color: GOLD }]], 540, 330, 124, t); text(String(y), 540, 650, 330, { font: 'bold', align: 'center', color: CREAM }); note('At the Stardew Valley booth, PAX West 2016', 1610, { alpha: .95 }); note('Photo: Zak, CC BY-SA 2.0'); return; }
    paper(t); const x0 = 130, x1 = 925, yb = 1400, yt = 640, X = y => x0 + (y - 2016.15) / 10 * (x1 - x0), Y = v => yb - v / 50 * (yb - yt), pts = [[X(2016.15), yb], ...MILES.map(([y, v]) => [X(y), Y(v)])], p = inout(prog(t, 20.0, 1.15)), cut = lerp(x0, x1, p);
    g.save(); g.beginPath(); g.rect(0, 0, cut, H); g.clip(); g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.lineTo(x1, yb); g.closePath(); g.save(); g.clip(); pic(img.rows, .95, 1150, 1500, 540, yb); g.globalAlpha = .25; g.fillStyle = LEAF; g.fillRect(0, 0, W, H); g.restore();
    g.lineJoin = 'round'; stroke(pts, 1, BERRY, 12); g.restore(); g.fillStyle = SOIL; g.fillRect(x0 - 10, yb, x1 - x0 + 20, 6);
    MILES.forEach(([y, v, s], i) => { if (X(y) > cut + 1) return; const big = i === 5; g.fillStyle = BERRY; g.beginPath(); g.arc(X(y), Y(v), big ? 22 : 14, 0, 7); g.fill(); if (!big) text(s, X(y) - 24, Y(v) - 20, 46, { font: 'bold', color: SOIL, align: i ? 'right' : 'left' }); });
    if (p >= 1) slam('50M', 740, 625, 150, t, 21.15, { color: BERRY }); text('2016', x0 - 10, yb + 60, 42, { font: 'bold', color: SOIL }); text('2026', x1 + 10, yb + 60, 42, { font: 'bold', color: SOIL, align: 'right' });
    line([['people', 20.54, ink], ['are', 20.88, ink]], 540, 310, 116, t); line([['still', 20.95, { ...si, color: BERRY }], ['buying', 21.23, ink], ['it', 21.69, ink]], 540, 455, 128, t); note('Copies sold, figures from the developer', 1540, { color: SOIL, alpha: .85 });
  }],
  [22.25, t => { // He never needed that job.
    const u = t - 22.25; landscape(t * .5 + 1, -60); const rise = out(prog(t, 22.95, .5)); if (rise) barone(540, 1010 + 1000 * (1 - rise) - u * 5, 1180);
    const f = u < 1 ? u : 1, a = out(prog(f, .2, .24)), b = out(prog(f, .44, .24)), c = out(prog(f, .68, .3)); // corners in, sides in, turn into the plane
    if (u < 1) { g.save(); g.translate(540, 1000); const s = 1 - .25 * b, w = 600, h = 816, L = -w / 2 * (1 - .52 * b), R = -L; g.scale(s, s * (1 - .3 * c)); g.rotate(1.25 * c); g.shadowColor = 'rgba(80,30,0,.4)'; g.shadowBlur = 40; g.shadowOffsetY = 20; const cy = -h / 2, cr = w / 2 * a;
      poly([[-w / 2 + cr, cy], [w / 2 - cr, cy], [R, cy + cr], [R, h / 2], [L, h / 2], [L, cy + cr]], '#fffdf6'); g.shadowColor = 'transparent'; g.save(); g.beginPath(); [[-w / 2 + cr, cy], [w / 2 - cr, cy], [R, cy + cr], [R, h / 2], [L, h / 2], [L, cy + cr]].forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.clip(); cv(w, t); g.restore();
      if (a > 0) { poly([[-w / 2 + cr, cy], [-w / 2 + cr, cy + cr], [L, cy + cr]], '#e9dcbd'); poly([[w / 2 - cr, cy], [w / 2 - cr, cy + cr], [R, cy + cr]], '#dccda8'); }
      if (b > 0) { poly([[0, cy], [L, cy + cr], [L, h / 2], [L + 150 * b, h / 2]], '#efe3c6'); poly([[0, cy], [R, cy + cr], [R, h / 2], [R - 150 * b, h / 2]], '#dccda8'); } g.restore(); }
    else { const p = 1 - Math.pow(1 - prog(t, 23.25, 1.7), 1.7), q = along(p); g.save(); g.strokeStyle = CREAM; g.lineWidth = 7; g.lineCap = 'round'; g.setLineDash([4, 26]); g.beginPath(); for (let k = 0; k <= 60 * p; k++) { const z = along(k / 60); k ? g.lineTo(z[0], z[1]) : g.moveTo(z[0], z[1]); } g.stroke(); g.restore(); plane(q[0], q[1] + Math.sin(t * 3) * 10 * p, q[2] + (p > .9 ? .1 : 0), 1 - .15 * p); }
    line([['He', 22.31, ink], ['never', 22.39, { font: 'serif', k: 1.3, color: BERRY }]], 540, 350, 180, t, .24); line([['needed', 22.67, ink]], 540, 520, 150, t); line([['that', 23.01, dk], ['job', 23.23, dk]], 540, 690, 140, t, .42);
    note('Photo: Treefort Music Fest, CC BY 2.0', 1880, { color: CREAM, alpha: .9 });
  }],
];
const enter = { 4.25: ['threshold', .3], 8.75: ['threshold', .28], 15.25: ['threshold', .28], 19.5: ['threshold', .28], 22.25: ['threshold', .28] };
const hits = [2.41], bright = [0, 4.25, 8.75, 13.25, 15.25, 19.5, 22.25];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['sunrise', 'rows', 'plant', 'barn', 'code', 'laptop', 'booth', 'summer', 'autumn', 'winter'].map(k => get(k, `photos/${k}.jpg`)), get('barone', 'photos/barone.webp')]);
  const mask = (m, fn) => { const c = layer(m.width, m.height); drawTo(c, () => { g.drawImage(m, 0, 0); fn(); }); return c; };
  tone.rows = mask(img.rows, () => { g.globalCompositeOperation = 'destination-in'; const r = g.createLinearGradient(0, 700, 0, 860); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, '#000'); g.fillStyle = r; g.fillRect(0, 0, 2400, 1600); });
  tone.shape = mask(img.barone, () => { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#cdb583'; g.fillRect(0, 0, 3000, 3000); });
  tone.code = mask(img.code, () => { g.globalCompositeOperation = 'soft-light'; g.fillStyle = '#4bd07a'; g.globalAlpha = .5; g.fillRect(0, 0, 3000, 3000); });
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
