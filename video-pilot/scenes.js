// The Altman pilot. Scene cuts sit on a 120 BPM grid (0.5 s) to match audio.py.
const DUR = 30, FPS = 24;
const A = layer(), B = layer();
const box = { box: PAPER, color: INK };

const scenes = [
  [0, t => { // You might think the CEO runs the company.
    fill(INK); cam(1 + t * .025, 0, 0, () => {
      line([['You', .1], ['might', .28], ['think', .46], ['the', .8], ['CEO', .92], ['runs', 1.22, it], ['the', 1.44], ['company', 1.54]], 960, 560, 76, t);
    }); crosses(t);
  }],
  [2, t => { // But OpenAI's own board / fired him.
    const fired = t >= 4, u = t - 2, k = out(prog(t, 2, .7)), p = prog(t, 4, 2); fill(INK);
    if (!fired) {
      const fx = lerp(1150, 990, k) - u * 14;
      stroke([[560, 360], [1000, 360], [1000, 250], [1790, 250], [1790, 640]], out(prog(t, 2.5, .8)), PAPER, 4);
      if (t > 3.2) square(1790, 640, 18, TEAL);
      if (t > 2.9) for (let i = 2; i > 0; i--) figure(fx - i * 62 * out(prog(t, 2.9, .5)), 90, 900, { yaw: -.5 + u * .25 - i * .16, id: 'altman', outline: 6, alpha: .9 });
      figure(fx, 90, 900, { yaw: -.5 + u * .25, id: 'altman', reveal: prog(t, 2, .45), outline: t > 2.6 ? 7 : 0 });
      g.fillStyle = TEAL; g.fillRect(150, 402, 150 * out(prog(t, 2.35, .3)), 108);
      decode('Sam', 150, 380, 150, t, 2.1, .4); decode('Altman', 320, 508, 150, t, 2.3, .5);
      decode('Chief executive', 326, 566, 30, t, 2.75, .35, { font: 'mono' }); decode('OpenAI', 326, 604, 30, t, 2.95, .3, { font: 'mono', color: '#7d8583' });
      if (t > 2.8) faceBox(fx + 440, 330, 330, t);
      line([['But', 2.5, box], ["OpenAI's", 2.7, box], ['own', 3.15, box], ['board', 3.35, box]], 500, 860, 66, t, .42);
    } else {
      const r = g.createRadialGradient(960, 420, 50, 960, 420, 1000); r.addColorStop(0, 'rgba(190,20,14,.62)'); r.addColorStop(1, 'rgba(60,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H);
      cam(1.12 - .1 * out(prog(t, 4, .5)) + p * .03, 0, 0, () => {
        g.save(); g.shadowColor = RED; g.shadowBlur = 60; text('Fired', 960, 640, 800, { font: 'goth', color: RED, align: 'center' }); g.restore();
        figure(560, 200, 800, { yaw: .1 + p * .25, id: 'altman', pal: ['#000000', '#f3f3ec'], outline: 0 });
      });
      decode('FRI 17 NOV 2023', 90, 1010, 34, t, 4.25, .5, { font: 'mono' });
      decode("Removed by OpenAI's board", 1330, 1010, 34, t, 4.5, .5, { font: 'mono' });
    }
    if (!fired) crosses(t);
  }],
  [6, t => { // The board's statement
    const u = t - 6; fill('#e9e8e2');
    cam(1.02 + u * .035, 0, -u * 12, () => {
      text('The reason?', 330, 270, 64, { color: INK, font: 'bold' });
      g.fillStyle = INK; g.fillRect(330, 310, 1260 * out(prog(t, 6.1, .6)), 3);
      const q = ['“…he was not consistently', 'candid in his communications', 'with the board…”'], s = 98;
      const hl = (x, y, w, a, d) => { g.fillStyle = ORANGE; g.fillRect(x, y - 82, w * inout(prog(t, a, d)), 106); };
      const pre = measure('“…he was ', s, 'bold');
      hl(330 + pre - 8, 450, measure('not consistently', s, 'bold') + 16, 6.9, .5); hl(322, 572, measure('candid', s, 'bold') + 16, 7.45, .25);
      q.forEach((l, i) => { const a = prog(t, 6.15 + i * .1, .3); text(l, 330, 450 + i * 122 + (1 - out(a)) * 30, s, { font: 'bold', color: '#15181b', alpha: a }); });
      text('OpenAI board statement, 17 November 2023', 332, 800, 34, { font: 'mono', color: '#5b5f60', alpha: prog(t, 6.5, .3) });
    });
  }],
  [9, t => { // But look who had the money
    fill('#04100d'); const u = t - 9;
    for (let i = 0; i < 9; i++) { // stylised notes riffling past
      const k = (u * 2.1 + i / 9) % 1, y = lerp(1180, 60, k), s = lerp(1.25, .55, k);
      g.save(); g.translate(960, y); g.scale(s, s * lerp(.75, .4, k)); g.globalAlpha = Math.sin(k * Math.PI) * .6; g.fillStyle = '#0d2b23'; g.fillRect(-800, -190, 1600, 380); g.strokeStyle = '#3d7a66'; g.lineWidth = 8; g.strokeRect(-770, -160, 1540, 320); g.beginPath(); g.ellipse(0, 0, 150, 130, 0, 0, 7); g.stroke();
      text('$', 0, 78, 220, { font: 'bold', color: '#3d7a66', align: 'center' }); text('$', -640, 60, 150, { font: 'bold', color: '#3d7a66', align: 'center' }); text('$', 640, 60, 150, { font: 'bold', color: '#3d7a66', align: 'center' }); g.restore();
    }
    g.fillStyle = 'rgba(2,8,7,.45)'; g.fillRect(0, 0, W, H);
    line([['But', 9.2], ['look', 9.4], ['who', 9.6], ['had', 9.8], ['the', 9.98], ['money', 10.12, { font: 'serif', k: 1.3 }]], 960, 580, 112, t);
  }],
  [11, t => { // Microsoft: reported $13B, about one minute's warning
    const u = t - 11; fill('#efeee8'); g.strokeStyle = '#d8d7cf'; g.lineWidth = 2; const off = u * 10;
    for (let x = -off; x < W; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 60; y < H; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    cam(1.06 + u * .015, 50, -40, () => {
      const node = (s, x, y, c, t0) => { const p = out(prog(t, t0, .3)); if (!p) return; const w = measure(s, 58, 'bold') + 80; g.save(); g.translate(x, y); g.scale(p, p); g.fillStyle = c; g.fillRect(-w / 2, -58, w, 116); text(s, 0, 20, 58, { font: 'bold', align: 'center' }); g.restore(); };
      const e = stroke([[430, 400], [430, 300], [1390, 300], [1390, 412]], inout(prog(t, 11.35, .8)), INK, 5);
      if (t > 11.35) square(e[0], e[1], 20, BLUE);
      for (let i = 0; i < 6; i++) { const k = (t * .8 + i / 6) % 1; if (t < 12.1) break; const d = k * 960; g.fillStyle = TEAL; g.fillRect(430 + d - 14, 291, 28, 18); }
      node('Microsoft', 430, 470, BLUE, 11.05); node('OpenAI', 1390, 470, TEAL, 11.75);
      const p = out(prog(t, 11.6, .4));
      if (p > 0) {
        const y = 380 + (1 - p) * 60; g.save(); g.globalAlpha = p; g.fillStyle = INK; g.fillRect(690, y, 440, 290);
        text('Reported investment', 910, y + 60, 32, { font: 'mono', align: 'center', color: '#b9bdb9' });
        text('$' + Math.round(13 * out(prog(t, 11.8, .8))) + 'B', 910, y + 210, 150, { font: 'num', align: 'center' }); g.restore(); frame(670, y - 20, 480, 330, prog(t, 11.7, .5), INK);
      }
      const warn = prog(t, 13, .25);
      if (warn) {
        stroke([[430, 530], [430, 860], [560, 860]], out(prog(t, 13, .35)), RED, 5);
        line([['Its', 13.15, { box: INK }], ['warning?', 13.35, { box: INK }]], 800, 885, 78, t, .4);
        line([['About', 13.75, { box: RED }], ['one', 13.95, { box: RED }], ['minute', 14.12, { box: RED }]], 1350, 885, 78, t, .4);
      }
    });
  }],
  [15, t => { // By Monday, Microsoft said it hired him
    const u = t - 15; g.fillStyle = BLUE; g.fillRect(0, 0, W, H); dots(900, 120, 960, 840, 48, t);
    figure(lerp(1250, 1000, out(prog(t, 15, .5))) - u * 18, 130, 860, { yaw: -.35 + u * .12, id: 'altman', pal: ['#04142c', '#0d3f86', '#6ea4ea', '#f3f3ec'], outline: 7 });
    ['FRI', 'SAT', 'SUN', 'MON'].forEach((d, i) => { const at = 15.05 + i * .17, on = t >= at && (i === 3 || t < at + .17); g.fillStyle = on ? PAPER : 'rgba(4,20,44,.55)'; g.fillRect(130 + i * 185, 170, 170, 100); text(d, 215 + i * 185, 238, 52, { font: 'num', color: on ? INK : PAPER, align: 'center' }); });
    popWord('Microsoft', 126, 540, 170, t, 15.75); popWord('hired him.', 126, 700, 170, t, 16.2);
    decode('Announced by CEO Satya Nadella', 134, 780, 32, t, 16.5, .45, { font: 'mono' });
  }],
  [17.5, t => { // More than 700 employees threatened to follow
    fill(INK); const cols = 35, rows = 22, u = t - 17.5; g.save();
    for (let i = 0; i < 770; i++) { // one square per employee
      const c = i % cols, r = i / cols | 0, stay = hash(i * 3.7) < .085, x0 = 120 + c * 33, y0 = 190 + r * 33;
      if (t < 17.55 + hash(i) * .5) continue;
      const go = stay ? 0 : inout(prog(t, 19.2 + (1 - c / cols) * .8 + hash(i + 5) * .35, 1.1)), a = hash(i + 11) * 6.28, rad = Math.sqrt(hash(i + 17)) * 170;
      const x = lerp(x0, 1590 + Math.cos(a) * rad, go), y = lerp(y0, 560 + Math.sin(a) * rad, go) + Math.sin(go * Math.PI) * (hash(i + 23) - .5) * 260;
      g.fillStyle = stay ? '#5c6264' : t > 18.4 + c * .012 ? (go > .5 ? BLUE : ORANGE) : PAPER; g.fillRect(x - 9, y - 9, 18, 18);
    }
    g.restore();
    corners(1370, 340, 440, 440); if (t > 19) text('Microsoft', 1590, 320, 48, { align: 'center', font: 'bold' });
    line([['More', 17.65], ['than', 17.82], ['700', 18.0, { font: 'num', k: 1, color: ORANGE }], ['employees', 18.35], ['threatened', 18.9, it], ['to', 19.35], ['follow', 19.5]], 960, 130, 78, t);
    text('1 square = 1 person, about 770 staff', 120, 985, 30, { font: 'mono', color: '#9aa09f', alpha: prog(t, 18.2, .3) });
  }],
  [21.5, t => { // Five days later, he was back
    const u = t - 21.5; g.fillStyle = TEAL; g.fillRect(0, 0, W, H); const k = out(prog(t, 21.5, .4));
    dots(80, 90, 1760, 900, 55, t);
    g.save(); g.transform(1, 0, -.14, 1, 150, 0); text('5', lerp(-500, 0, k) + u * 10, 930, 1040, { font: 'bold' }); g.restore();
    popWord('days', 760, 480, 210, t, 21.75); popWord('later', 800, 610, 120, t, 21.95);
    figure(lerp(1950, 1060, out(prog(t, 22.2, .45))) - u * 14, 150, 827, { yaw: .4 - u * .22, id: 'altman', pal: ['#02241b', '#075c47', '#7ccdb8', '#f3f3ec'], outline: 7 });
    line([['He', 22.55, { box: INK }], ['was', 22.72, { box: INK }], ['back', 22.88, { box: INK }]], 960, 930, 120, t, .4);
  }],
  [24, t => { // Most of the board that fired him was gone
    fill(INK); const u = t - 24;
    for (let i = 0; i < 4; i++) {
      const x = 130 + i * 425, gone = i === 1 ? 0 : prog(t, [24.9, 0, 25.15, 25.4][i], .4), on = prog(t, 24.02 + i * .07, .2);
      if (!on) continue; g.fillStyle = '#14191c'; g.fillRect(x, 250, 385, 480); g.save(); g.beginPath(); g.rect(x, 250, 385, 480); g.clip();
      figure(x - 45, 285, 475, { yaw: (i - 1.5) * -.22, v: i + 1, reveal: gone ? 1 - gone : on, seed: i * 9, pal: ['#0a0d0f', '#3c4244', '#9aa09f', '#f3f3ec'] }); g.restore();
      if (gone > .6) { stroke([[x + 40, 290], [x + 345, 690]], out(prog(gone, .6, .4)), RED, 8); stroke([[x + 345, 290], [x + 40, 690]], out(prog(gone, .6, .4)), RED, 8); }
      corners(x - 12, 238, 409, 504, gone > .6 ? RED : PAPER); text(gone > .6 ? 'Out' : 'Director', x, 790, 34, { font: 'mono', color: gone > .6 ? RED : '#9aa09f' });
    }
    line([['Most', 24.15], ['of', 24.3], ['that', 24.42], ['board', 24.58], ['was', 24.85], ['gone', 25.0, { font: 'serif', k: 1.18, color: RED }]], 960, 930, 92, t);
  }],
  [26.5, t => { // The board had the vote. It never had the leverage.
    fill(INK); const r = g.createRadialGradient(960, 1250, 50, 960, 1250, 1000); r.addColorStop(0, 'rgba(15,163,127,.28)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    const soft = (words, y, dim) => { let x = 0; const m = words.map(([s, , o = {}]) => measure(s, 96 * (o.k || 1), o.font)); x = 960 - (m.reduce((a, b) => a + b) + 28 * (words.length - 1)) / 2;
      words.forEach(([s, t0, o = {}], i) => { const p = prog(t, t0, .35); if (p) text(s, x, y, 96 * (o.k || 1), { font: o.font, blur: (1 - p) * 14, alpha: p * dim }); x += m[i] + 28; }); };
    cam(1 + (t - 26.5) * .012, 0, 0, () => {
      soft([['The', 26.6], ['board', 26.72], ['had', 26.95], ['the', 27.08], ['vote.', 27.2]], 500, 1 - .6 * prog(t, 27.9, .4));
      soft([['It', 27.95], ['never', 28.08], ['had', 28.3], ['the', 28.42], ['leverage.', 28.55, it]], 630, 1);
    });
    const f = prog(t, 29.5, .45); if (f) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
  }],
];

// How each scene arrives: [kind, seconds]. A hard cut is the default.
const enter = { 2: ['blocks', .3], 6: ['stairs', .5], 9: ['threshold', .4], 11: ['blocks', .3], 17.5: ['blocks', .35], 24: ['threshold', .3] };
const hits = [4, 15, 21.5, 26.5]; // short picture tears

function render(t) {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--;
  const [t0, fn] = scenes[i], [kind, d] = enter[t0] || [], next = scenes[i + 1]; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && kind !== 'stairs' && t < t0 + d) {
    drawTo(A, () => scenes[i - 1][1](t)); drawTo(B, () => fn(t)); g.drawImage(A, 0, 0);
    kind === 'blocks' ? blocks(B, prog(t, t0, d), 60, i) : threshold(B, .1 + .9 * prog(t, t0, d), i);
  } else fn(t);
  for (const k in enter) if (enter[k][0] === 'stairs') { const p = prog(t, +k - enter[k][1] / 2, enter[k][1]); if (p > 0 && p < 1) stairs(p); }
  for (const h of hits) if (t >= h && t < h + .17) glitch(1 - (t - h) / .17, Math.floor(t * 24));
  finish(t, [6, 11, 15, 21.5].includes(t0) ? .14 : .45);
}

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  for (const id of ['altman']) { const im = new Image(); im.src = `assets/${id}.png`; await im.decode().then(() => photos[id] = im, () => {}); }
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
