// "The Blue Link": marketing predictions for 2027. 1920x1080.
// Blue is the click everyone chases. It turns orange when the story turns to people.
// Scene starts and word times come from words.json, so re-recording the voice re-times the video.
const DUR = 54.5, LINK = '#1b35ea', SUN = '#f58a07', INKY = '#0c0d12', GREY = '#8a8d98', WHITE = '#ffffff';
Object.assign(FONT, { heavy: '700 #px Heavy', play: '#px Play' });
setFont = (f, z) => { g.font = FONT[f].replace('#', z); g.letterSpacing = ({ heavy: -.055, bold: -.04, play: -.03 }[f] || 0) * z + 'px'; g.wordSpacing = (f === 'heavy' || f === 'bold' ? .07 : 0) * z + 'px'; };
const img = {}, tone = {}; let L = [];
const w = (l, i) => L[l].words[i][1] - .05;     // when word i of line l is spoken
const at = l => L[l].scene;
const step = (t, n = 8) => Math.floor(t * n + 1e-6) / n; // stop-motion time
const fade = (t, t0, d = .14) => clamp((t - t0) / d);

// One row of mixed type. Items: [text, start, font, size, colour, lift]. Positions are fixed up front, so nothing shifts as words arrive.
function row(t, x, y, items, { align = 'left', gap = .2 } = {}) {
  const m = items.map(([s, , f, z]) => measure(s, z, f)), gaps = items.map((a, i) => i ? gap * Math.min(a[3], items[i - 1][3]) : 0);
  let cx = x - (align === 'center' ? .5 : align === 'right' ? 1 : 0) * (m.reduce((a, b) => a + b, 0) + gaps.reduce((a, b) => a + b, 0));
  items.forEach(([s, t0, f, z, c = INKY, lift = 0], i) => { cx += gaps[i]; const a = fade(t, t0); if (a > 0) text(s, cx, y - lift, z, { font: f, color: c, alpha: a }); cx += m[i]; });
}
function put(im, cx, cy, width, { rot = 0, sx = 1, sy = 1, alpha = 1 } = {}) {
  const k = width / im.width; g.save(); g.globalAlpha *= alpha; g.translate(cx, cy); g.rotate(rot); g.scale(k * sx, k * sy); g.imageSmoothingQuality = 'high'; g.drawImage(im, -im.width / 2, -im.height / 2); g.restore();
}
function cover(im, zoom = 1, fx = .5, fy = .5) { // fill the frame; fx, fy pick the part kept
  const k = Math.max(W / im.width, H / im.height) * zoom; g.imageSmoothingQuality = 'high'; g.drawImage(im, (W - im.width * k) * fx, (H - im.height * k) * fy, im.width * k, im.height * k);
}
function source(s, t, t0, color = GREY, x = 1830, align = 'right') { text(s, x, 1034, 30, { font: 'bold', color, align, alpha: fade(t, t0, .3) }); }
function round(x, y, ww, h, r, c) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, ww, h, r); g.fill(); }
function numeral(n, t, t0, color, x = 1830) { text(n, x, 210, 190, { font: 'play', color, align: 'right', alpha: fade(t, t0) }); }

const HAND = `     XX          |    X..X         |    X..X         |    X..X         |    X..X         |    X..XXX       |    X..X..XXX    |    X..X..X..XX  |    X..X..X..X.X |XXX X..X..X..X..X|X..XX........X..X|X...X...........X| X..X...........X|  X.X...........X|  X.............X|   X............X|   X...........X |    X..........X |    X..........X |     X........X  |     X........X  |     XXXXXXXXXX  `.split('|');
const hands = {};
function handArt(c, edge, side) {
  const key = c + edge; if (hands[key]) return hands[key]; const n = 20, d = 34;
  return hands[key] = drawTo(layer(17 * n + d, 22 * n + d), () => {
    const cells = (dx, col) => HAND.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ' ') { g.fillStyle = col || (ch === 'X' ? edge : c); g.fillRect(x * n + dx, y * n + dx, n + .5, n + .5); } }));
    for (let i = d; i > 0; i -= 2) cells(i, side); cells(0);
  });
}
const hand = (cx, cy, ww, o = {}, c = LINK, edge = '#0a1470', side = '#0f1f9c') => put(handArt(c, edge, side), cx, cy, ww, o);

function monitor(x, y, width, fn) { // the photo monitor, with fn drawing on its screen (640 x 660 units)
  const m = img.monitor, k = width / m.width; g.save(); g.translate(x, y); g.scale(k, k); g.drawImage(m, 0, 0);
  g.save(); g.transform(1, .045, 0, 1, 0, 0); round(212, 736, 88, 34, 4, '#364254'); g.restore(); round(562, 900, 70, 28, 2, '#16181d'); // plain fascia, no maker's names
  g.beginPath(); [[146, 140], [697, 103], [606, 727], [61, 700]].forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.clip();
  g.fillStyle = '#f7f7f2'; g.fillRect(0, 0, 800, 800); g.transform(545 / 640, -30 / 640, -86 / 660, 580 / 660, 146, 134); fn(); g.restore();
}
function searchUI(t, q, t0) {
  round(50, 60, 540, 86, 43, WHITE); g.strokeStyle = '#c9ccd6'; g.lineWidth = 4; g.beginPath(); g.roundRect(50, 60, 540, 86, 43); g.stroke();
  const n = Math.floor(clamp((t - t0) / .9) * q.length); text(q.slice(0, n) + (t % .5 < .25 ? '|' : ''), 86, 116, 38, { font: 'bold', color: INKY });
}

function s1(t) {
  fill(WHITE); put(tone.blue, 40, 560, 1000, { rot: step(t) * .55 });
  row(t, 700, 370, [['When', w(0, 0), 'heavy', 170], ['did you', w(0, 1), 'play', 150]]);
  row(t, 706, 520, [['last', w(0, 3), 'play', 150], ['click a', w(0, 4), 'heavy', 170]]);
  row(t, 694, 790, [['blue link', w(0, 6), 'heavy', 300, LINK]]);
  const p = out(prog(t, w(0, 7), .35)), ww = measure('blue link', 300, 'heavy'); g.fillStyle = LINK; g.fillRect(704, 826, (ww - 14) * p, 18);
  if (t > w(0, 7) - .1) { const q = out(prog(t, w(0, 7) - .1, .4)); hand(lerp(1990, 1730, q), lerp(1200, 920, q), 170, {}, WHITE, INKY, '#c4c7d2'); }
}
function s2(t) {
  cover(img.field, 1, .5, .62); const x = 620, y = 372;
  g.save(); g.filter = 'blur(18px)'; g.fillStyle = 'rgba(16,30,8,.55)'; g.beginPath(); g.ellipse(x + 370, y + 652, 350, 40, 0, 0, 7); g.fill(); g.restore();
  monitor(x, y, 680, () => {
    searchUI(t, 'best agency near me', at(1) + .1); const a = fade(t, w(1, 6), .2); if (a <= 0) return; g.save(); g.globalAlpha = a;
    round(50, 190, 540, 250, 26, '#e4e9ff'); text('AI answer', 82, 246, 36, { font: 'heavy', color: LINK }); [440, 470, 300].forEach((k, i) => round(82, 276 + i * 48, k, 20, 10, '#9fb0f5'));
    [[330, 510], [270, 574]].forEach(([k, yy]) => round(82, yy, k, 20, 10, '#d4d6de')); g.restore();
  });
  tone.tuft && g.drawImage(tone.tuft, 0, 0);
  const b = w(1, 6);
  if (t < b) { row(t, 960, 170, [['If you', w(1, 0), 'play', 120], ['searched', w(1, 2), 'heavy', 150], ['for something', w(1, 3), 'heavy', 110]], { align: 'center' }); row(t, 960, 300, [['today', w(1, 5), 'play', 140, LINK]], { align: 'center' }); }
  else { row(t, 960, 175, [['How many', b, 'play', 130], ['websites', w(1, 8), 'heavy', 175, LINK]], { align: 'center' }); row(t, 960, 310, [['did you', w(1, 9), 'heavy', 110], ['open?', w(1, 11), 'play', 140]], { align: 'center' }); }
  text('marketing predictions', 90, 1020, 34, { font: 'bold', color: WHITE }); text('2027', 1830, 1020, 34, { font: 'bold', color: WHITE, align: 'right' });
}
function s3(t) {
  fill(LINK); put(img.pug, 1310, 700, 1160, { rot: Math.sin(step(t, 4) * 2.2) * .014 });
  row(t, 110, 300, [['Be', w(2, 0), 'play', 150, WHITE], ['honest.', w(2, 1), 'play', 150, WHITE]]);
  row(t, 104, 500, [['Maybe', w(2, 2), 'heavy', 140, WHITE]]); row(t, 98, 680, [['none.', w(2, 3), 'heavy', 230, WHITE]]);
  row(t, 110, 860, [['You just', w(2, 4), 'heavy', 84, '#c9d2ff'], ['read', w(2, 6), 'play', 92, WHITE]]); row(t, 110, 960, [['the answer.', w(2, 7), 'heavy', 84, '#c9d2ff']]);
}
const PEOPLE = [[372, 110], [332, 172], [652, 236], [932, 186], [1034, 208], [1312, 150], [1392, 280], [986, 735], [1126, 660], [1194, 620], [1278, 796], [1402, 670], [1526, 670], [1686, 600], [1620, 770]];
function s4(t) {
  g.imageSmoothingQuality = 'high'; g.drawImage(tone.crowd, 0, 0); 
  PEOPLE.forEach(([x, y], i) => { const t0 = at(3) + .1 + i * .06, p = out(prog(t, t0, .25)); if (p > 0) hand(x + 22, y - 30 - 50 * (1 - p) + 4 * Math.sin(step(t) * 6 + i), 62, { rot: Math.PI, alpha: p }, '#2f49ff', '#050a4a', '#050a4a'); });
  row(t, 90, 515, [['Your', w(3, 0), 'play', 170, WHITE], ['customers', w(3, 1), 'heavy', 230, WHITE]]); row(t, 96, 650, [['do the', w(3, 2), 'heavy', 130, WHITE], ['same.', w(3, 4), 'play', 160, WHITE]]);
}
function s5(t) {
  fill(WHITE); const k = clamp((t - w(4, 5)) / .3); hand(230, 640, 640, { rot: -.16 + .05 * Math.sin(step(t) * 3) + .5 * out(k), sy: 1 }, k > 0 ? '#5b6ef5' : LINK);
  row(t, 700, 330, [['They', w(4, 0), 'heavy', 170], ['never', w(4, 1), 'play', 175], ['left.', w(4, 2), 'heavy', 170]]);
  row(t, 706, 560, [['They just', w(4, 3), 'heavy', 110], ['stopped', w(4, 5), 'play', 130]]); row(t, 694, 790, [['clicking.', w(4, 6), 'heavy', 270, LINK]]);
  source('Clicked a result: 15% of visits without an AI summary, 8% with one. Pew, 2025', t, w(4, 2));
}
function s6(t) {
  cover(img.grass, 1, .5, .55); row(t, 990, 200, [['So,', w(5, 0), 'play', 140, WHITE], ["here’s", w(5, 1), 'play', 140, WHITE]], { align: 'center' });
  [['20', w(5, 2), 0], ['27', w(5, 4), 1]].forEach(([s, t0, i]) => { const p = out(prog(t, t0, .45)), ww = measure('2027', 830, 'heavy'); if (p > 0) text(s, (W - ww) / 2 + i * measure('20', 830, 'heavy') - 20, 890 + 420 * (1 - p), 830, { font: 'heavy', color: WHITE }); });
  g.drawImage(tone.blades, 0, 0);
}
function s7(t) {
  const b = w(6, 9);
  if (t < b) {
    g.drawImage(tone.shop, 0, 0); round(92, 150, 580, 690, 34, 'rgba(8,14,40,.35)'); round(80, 130, 580, 690, 34, WHITE);
    text('AI answer', 126, 218, 50, { font: 'heavy', color: LINK }); [470, 490, 380].forEach((k, i) => round(126, 262 + i * 44, k, 18, 9, '#d3d7e6'));
    const p = out(prog(t, w(6, 3), .35)); g.save(); g.globalAlpha = p; round(116, 430, 508, 150, 24, LINK); text('Your brand', 370, 528, 84, { font: 'heavy', color: WHITE, align: 'center' }); g.restore();
    [450, 300].forEach((k, i) => round(126, 636 + i * 44, k, 18, 9, '#d3d7e6')); round(126, 740, 150, 34, 17, '#e4e9ff'); round(290, 740, 110, 34, 17, '#e4e9ff');
    numeral('One', t, w(6, 0), WHITE);
    row(t, 760, 420, [['The', w(6, 1), 'play', 140, WHITE], ['AI answer', w(6, 2), 'heavy', 190, WHITE]]); row(t, 766, 560, [['is the', w(6, 4), 'heavy', 110, WHITE], ['new', w(6, 6), 'play', 140, WHITE]]);
    row(t, 756, 780, [['shop window.', w(6, 7), 'heavy', 185, WHITE]]);
  } else {
    fill(WHITE); for (let i = 0; i < 4; i++) { const p = out(prog(t, b + i * .13, .4)), on = i < 3; hand(180 + i * 222, 1330 - p * (on ? 520 : 330) + (on ? 10 * Math.sin(step(t) * 4 + i * 1.7) : 0), 215, { rot: (i - 1.5) * .05 }, on ? LINK : '#dfe1e8', on ? '#0a1470' : '#a9acb8', on ? '#0f1f9c' : '#c4c7d2'); }
    row(t, 90, 400, [['3', b, 'heavy', 420, LINK], ['in', w(6, 10), 'play', 260], ['4', w(6, 11), 'heavy', 420, LINK]], { gap: .12 });
    row(t, 1090, 520, [['marketers', w(6, 12), 'heavy', 165]]); row(t, 1094, 650, [['plan to', w(6, 13), 'play', 120], ['spend', w(6, 15), 'heavy', 125]]);
    row(t, 1090, 790, [['more', w(6, 16), 'heavy', 165, LINK], ['to be', w(6, 17), 'play', 110]]); row(t, 1094, 910, [['seen there.', w(6, 19), 'heavy', 125]]);
    source('Kantar, Marketing Trends 2027 (net 75%)', t, b + .3);
  }
}
function s8(t) {
  const b = w(7, 4);
  if (t < b) {
    fill(WHITE); put(tone.disco, 60, 640, 1200, { rot: Math.sin(step(t) * 2.4) * .12 });
    for (let i = 0; i < 9; i++) { const s = 26 * Math.abs(Math.sin(step(t) * 5 + i * 1.9)), x = 60 + hash(i) * 520, y = 280 + hash(i + 20) * 640; g.fillStyle = WHITE; g.beginPath(); [[0, -1], [.16, -.16], [1, 0], [.16, .16], [0, 1], [-.16, .16], [-1, 0], [-.16, -.16]].forEach(([a, c], j) => g[j ? 'lineTo' : 'moveTo'](x + a * s * 1.6, y + c * s * 1.6)); g.fill(); }
    numeral('Two', t, w(7, 0), LINK); row(t, 760, 560, [['Proof', w(7, 1), 'heavy', 330, LINK]]);
    row(t, 790, 760, [['beats', w(7, 2), 'heavy', 130], ['polish.', w(7, 3), 'play', 210, GREY]]);
  } else {
    fill('#e3e9ff'); put(img.hide, 430, 1080 - img.hide.height / 2 * (880 / img.hide.width) + 210, 880, { sx: -1 });
    row(t, 960, 330, [['A third', b, 'heavy', 270, LINK]]); row(t, 972, 450, [['of', w(7, 6), 'play', 110], ['consumers', w(7, 7), 'heavy', 115]]);
    row(t, 968, 610, [['will', w(7, 8), 'heavy', 110], ['turn away', w(7, 9), 'play', 150]]); row(t, 972, 740, [['content with', w(7, 11), 'heavy', 110]]);
    row(t, 968, 890, [['no clear', w(7, 13), 'heavy', 130, LINK], ['source.', w(7, 15), 'play', 160, LINK]]);
    source('Forrester, 2027 Predictions: B2C, CX and digital', t, b + .3, '#6d7390');
  }
}
const BILL = ['Chatbot', 'Content tool', 'Image tool', 'AI agent', 'Another agent', 'Agent manager'];
function s9(t) {
  fill('#171c5c'); const x = 1190, ww = 560, cut = w(8, 7), n = clamp((t - at(8) + .12) / 1.7), top = -1040 + 1070 * out(n);
  const paper = (y0, y1) => { g.fillStyle = '#fbfaf4'; g.beginPath(); g.moveTo(0, y0); g.lineTo(ww, y0); g.lineTo(ww, y1); for (let i = 0; i <= 20; i++) g.lineTo(ww - i * ww / 20, y1 + (i % 2 ? 14 : 0)); g.closePath(); g.fill(); };
  const mono = (s, xx, y, z, c = INKY, align = 'left') => text(s, xx, y, z, { font: 'mono', color: c, align }), li = (i, y) => { mono(BILL[i], 44, y, 34); mono('$$$', ww - 44, y, 34, i > 3 ? LINK : INKY, 'right'); };
  g.save(); g.translate(x, top); g.rotate(.03); paper(0, 690); text('AI bill', 44, 120, 100, { font: 'heavy', color: INKY }); mono('2027', ww - 44, 114, 40, GREY, 'right'); g.strokeStyle = '#b9b9b0'; g.lineWidth = 3; g.setLineDash([12, 10]); g.beginPath(); g.moveTo(44, 170); g.lineTo(ww - 44, 170); g.stroke(); g.setLineDash([]);
  for (let i = 0; i < 4; i++) li(i, 250 + i * 116);
  const p = Math.max(0, t - cut); g.translate(ww / 2 + 60 * p, 690 + 1100 * p * p); g.rotate(p * .55); g.translate(-ww / 2, -690); paper(690, 1010); li(4, 780); li(5, 896); g.restore();
  numeral('Three', t, w(8, 0), '#9fb0ff', 560); row(t, 110, 430, [['The', w(8, 1), 'play', 130, WHITE], ['AI bill', w(8, 2), 'heavy', 210, WHITE]]); row(t, 116, 570, [['lands.', w(8, 4), 'play', 170, '#9fb0ff']]);
  row(t, 114, 720, [['Consumer brands', w(8, 5), 'heavy', 88, WHITE]]); row(t, 114, 830, [['scale back', w(8, 7), 'play', 104, WHITE], ['a third', w(8, 10), 'heavy', 112, '#9fb0ff']]); row(t, 114, 930, [['of their AI projects.', w(8, 11), 'heavy', 78, WHITE]]);
  source('Forrester, 2027 Predictions: B2C, CX and digital', t, w(8, 5), '#8e97c9', 114, 'left');
}
function s10(t) {
  cover(img.forest); g.fillStyle = 'rgba(3,6,24,.42)'; g.fillRect(0, 0, W, H); const a = at(9), end = w(9, 10);
  // two flight lanes, above and below the words
  const LANES = [[-1.5, 900, 1, 330], [-1.9, 150, .9, 200], [-.5, 170, 1.1, 260], [.3, 930, .9, 230], [1.2, 130, 1, 210], [1.7, 900, 1.15, 300]];
  for (let i = 0; i < 6; i++) { const [d, yy, v, z] = LANES[i], q = (t - a - d) / 3.1 * v, s = step(t, 12); if (q <= 0 || q >= 1) continue; put(img.fly, lerp(-200, 2120, q), yy + 45 * Math.sin(q * 8 + i), z, { rot: .9 + .25 * Math.sin(s * 7 + i), sx: .45 + .55 * Math.abs(Math.sin(s * 9 + i * 1.3)) }); }
  row(t, 960, 420, [['Keep', w(9, 0), 'heavy', 170, WHITE], ['chasing', w(9, 1), 'play', 200, WHITE], ['clicks,', w(9, 2), 'heavy', 210, WHITE]], { align: 'center' });
  row(t, 960, 610, [["and you’ll only", w(9, 3), 'heavy', 104, '#cdd8ff'], ['count', w(9, 6), 'play', 130, WHITE]], { align: 'center' }); row(t, 960, 760, [['the ones', w(9, 7), 'heavy', 104, '#cdd8ff'], ['you lose.', w(9, 9), 'heavy', 150, '#8ea4ff']], { align: 'center' });
}
function s11(t) {
  const b = w(10, 4), c = w(10, 6), stand = (im, cx, ww, dy = 0) => put(im, cx, H + dy - im.height / 2 * (ww / im.width), ww);
  if (t < b) { fill('#ff8a1f'); stand(img.joy, 1400, 800, 230); row(t, 110, 330, [['But', w(10, 0), 'play', 170], ['show', w(10, 1), 'heavy', 170]]); row(t, 104, 580, [['real', w(10, 2), 'play', 290, WHITE]]); row(t, 98, 830, [['faces.', w(10, 3), 'heavy', 300, WHITE]]); }
  else if (t < c) { fill('#ffc42e'); stand(img.hat, 460, 800, 60); row(t, 870, 480, [['Real', b, 'play', 260]]); row(t, 860, 700, [['customers.', w(10, 5), 'heavy', 215]]); }
  else { fill('#ff6b2c'); stand(img.laugh, W - 420, 840, 220); row(t, 100, 500, [['Straight', c, 'heavy', 230, WHITE]]); row(t, 108, 740, [['answers.', w(10, 7), 'play', 270, WHITE]]); }
}
function s12(t) {
  cover(img.wheat, 1.02, .5, .9); const b = w(11, 4);
  put(img.parrot, 390, 760 + 6 * Math.sin(step(t) * 7), 700, { rot: .03 * Math.sin(step(t) * 6) });
  const p = out(prog(t, w(11, 2), .3)); if (p > 0) { g.save(); g.translate(720, 640); g.scale(p, p); round(0, -190, 400, 170, 40, WHITE); g.fillStyle = WHITE; g.beginPath(); g.moveTo(40, -60); g.lineTo(-20, 20); g.lineTo(120, -40); g.fill(); text('“Ask them.”', 200, -84, 66, { font: 'heavy', color: INKY, align: 'center' }); g.restore(); }
  const q = out(prog(t, b - .1, .45)); g.save(); g.filter = 'blur(16px)'; g.fillStyle = 'rgba(20,28,6,.6)'; g.beginPath(); g.ellipse(lerp(2000, 1240, q) + 370, 1046, 330, 30, 0, 0, 7); g.fill(); g.restore(); monitor(lerp(2000, 1240, q), 420, 640, () => { round(50, 170, 540, 290, 36, SUN); if (t > w(11, 7)) text('“Ask them.”', 320, 340, 84, { font: 'heavy', color: WHITE, align: 'center' }); else [0, 1, 2].forEach(i => { g.fillStyle = WHITE; g.beginPath(); g.arc(240 + i * 80, 315 - 14 * Math.max(0, Math.sin(step(t, 12) * 9 - i)), 17, 0, 7); g.fill(); }); });
  if (t < b) row(t, 960, 250, [['And', w(11, 0), 'play', 140], ['people', w(11, 1), 'heavy', 190], ['repeat you.', w(11, 2), 'heavy', 190]], { align: 'center' });
  else row(t, 960, 250, [['So do', b, 'play', 170], ['the machines.', w(11, 6), 'heavy', 200]], { align: 'center' });
}
function s13(t) {
  fill(WHITE); const T0 = L[12].end + .15, rt = step(t) * .55;
  if (t < T0 + .55) {
    g.save(); g.globalAlpha = 1 - clamp((t - T0 - .2) / .2);
    row(t, 700, 300, [['In 2027,', w(12, 0), 'play', 150]]); row(t, 696, 480, [['be the', w(12, 4), 'heavy', 130], ['brand', w(12, 6), 'heavy', 210, SUN]]);
    row(t, 700, 650, [['the answer', w(12, 7), 'heavy', 130]]); row(t, 694, 850, [["can’t", w(12, 9), 'heavy', 170, SUN], ['leave out.', w(12, 10), 'play', 195, SUN]]); g.restore();
  }
  // the flower rolls in, covers the line, then rolls off and leaves the sign-off
  const a = inout(prog(t, T0, .6)), b = inout(prog(t, T0 + .75, .65)), x = t < T0 + .7 ? lerp(40, 960, a) : lerp(960, 2700, b);
  if (t >= T0 + .55) { row(t, 960, 590, [['See you in', T0, 'heavy', 170, INKY], ['2027.', T0, 'play', 210, SUN]], { align: 'center' }); if (b < .98) { g.save(); g.beginPath(); g.fillStyle = WHITE; g.fillRect(x, 0, W, H); g.restore(); } }
  put(tone.orange, x, 560, lerp(1000, 1500, t < T0 + .7 ? a : 1), { rot: rt + a * 1.4 + b * 3 });
}
const fns = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13]; let scenes = [];
render = t => { g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; let i = fns.length - 1; while (i && at(i) > t + 1e-6) i--; fns[i](t); };

function soft(im, f) { return drawTo(layer(im.width, im.height), () => { g.filter = f; g.drawImage(im, 0, 0); }); }
function keep(fn, test) { // redraws only the pixels that pass the test, for grass in front of things
  const c = drawTo(layer(), fn), q = c.getContext('2d'), d = q.getImageData(0, 0, W, H); for (let i = 0; i < d.data.length; i += 4) d.data[i + 3] = 255 * test(d.data[i], d.data[i + 1], d.data[i + 2], i / 4 / W | 0, i / 4 % W); q.putImageData(d, 0, 0); return c;
}
window.ready = (async () => {
  L = (await (await fetch('words.json')).json()).lines;
  await Promise.all(['700 9px Heavy', '600 9px Sans', '9px Play', '500 9px Mono'].map(f => document.fonts.load(f)));
  await Promise.all(['flower-blue.webp', 'flower-orange.webp', 'monitor.webp', 'pug.webp', 'disco.webp', 'hide.webp', 'joy.webp', 'hat.webp', 'laugh.webp', 'parrot.webp', 'fly.webp', 'field.jpg', 'crowd.jpg', 'grass.jpg', 'shop.jpg', 'forest.jpg', 'wheat.jpg'].map(async f => { const m = new Image(); m.src = 'photos/' + f; await m.decode(); img[f.split('.')[0]] = m; }));
  tone.blue = img['flower-blue']; tone.orange = img['flower-orange'];
  tone.disco = drawTo(layer(1035, 1035), () => { g.beginPath(); g.ellipse(517, 517, 512, 505, 0, 0, 7); g.clip(); g.drawImage(img.disco, 0, -165); });
  tone.crowd = drawTo(layer(), () => { g.filter = 'saturate(.25) brightness(.62) contrast(1.1)'; g.drawImage(img.crowd, 0, 1000, 2000, 1125, 0, 0, W, H); });
  tone.shop = drawTo(layer(), () => { g.filter = 'brightness(.62) saturate(1.5) hue-rotate(18deg)'; g.drawImage(img.shop, 0, 373, 1706, 960, 0, 0, W, H); });
  tone.blades = keep(() => cover(img.grass, 1, .5, .55), (r, gr, b, y) => y < 700 ? 0 : clamp((gr - b * 1.02 + 6) / 26));
  tone.tuft = keep(() => { cover(img.field, 1, .5, .62); }, (r, gr, b, y, x) => y > 955 + 14 * hash(Math.floor(x / 5)) + 10 * Math.sin(x * .07) ? 1 : 0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
