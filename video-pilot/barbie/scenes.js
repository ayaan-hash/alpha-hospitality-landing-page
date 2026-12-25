// "The world's pink paint": 29.25 s vertical Short. Its signature is liquid paint: pours between scenes, cans that drain, a screen that empties.
// Words sit on the recorded voice (words.json). Shorts buttons cover the bottom and lower right, so key text stays above y = 1520.
const DUR = 29.25, FPS = 24, PINK = '#ff2f98', HOT = '#ff5cb4', DEEP = '#a30056', ICE = '#bfeaff', COLD = '#1583c4';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK }, pb = { box: PINK }, ink = { color: INK }, OFF = -3000;
const TEXAS = [[-0.193,-0.49],[-0.139,-0.486],[-0.094,-0.483],[-0.056,-0.481],[-0.017,-0.479],[0.022,-0.478],[0.015,-0.301],[0.019,-0.303],[0.022,-0.301],[0.032,-0.288],[0.036,-0.284],[0.043,-0.283],[0.045,-0.287],[0.05,-0.287],[0.055,-0.283],[0.058,-0.283],[0.06,-0.29],[0.072,-0.279],[0.073,-0.268],[0.077,-0.268],[0.084,-0.266],[0.089,-0.268],[0.094,-0.264],[0.101,-0.262],[0.105,-0.259],[0.11,-0.259],[0.113,-0.262],[0.118,-0.26],[0.125,-0.252],[0.13,-0.254],[0.134,-0.261],[0.139,-0.259],[0.148,-0.257],[0.152,-0.26],[0.154,-0.258],[0.152,-0.254],[0.154,-0.247],[0.159,-0.245],[0.163,-0.246],[0.165,-0.245],[0.162,-0.237],[0.17,-0.232],[0.173,-0.233],[0.182,-0.241],[0.184,-0.244],[0.188,-0.244],[0.191,-0.241],[0.19,-0.237],[0.194,-0.236],[0.198,-0.238],[0.201,-0.236],[0.2,-0.231],[0.203,-0.229],[0.207,-0.229],[0.21,-0.233],[0.216,-0.233],[0.219,-0.237],[0.221,-0.235],[0.222,-0.23],[0.219,-0.227],[0.222,-0.221],[0.227,-0.22],[0.228,-0.227],[0.236,-0.234],[0.235,-0.24],[0.242,-0.24],[0.243,-0.233],[0.246,-0.231],[0.25,-0.233],[0.252,-0.229],[0.258,-0.231],[0.259,-0.236],[0.265,-0.234],[0.262,-0.231],[0.266,-0.228],[0.27,-0.228],[0.272,-0.224],[0.277,-0.224],[0.283,-0.216],[0.286,-0.218],[0.288,-0.223],[0.293,-0.221],[0.296,-0.223],[0.296,-0.228],[0.301,-0.231],[0.307,-0.23],[0.31,-0.232],[0.313,-0.232],[0.314,-0.234],[0.321,-0.23],[0.324,-0.232],[0.327,-0.231],[0.327,-0.235],[0.33,-0.234],[0.341,-0.238],[0.343,-0.234],[0.353,-0.232],[0.362,-0.233],[0.366,-0.241],[0.373,-0.239],[0.38,-0.232],[0.385,-0.232],[0.389,-0.225],[0.394,-0.221],[0.4,-0.223],[0.405,-0.217],[0.409,-0.217],[0.41,-0.215],[0.414,-0.216],[0.419,-0.21],[0.422,-0.212],[0.422,-0.212],[0.424,-0.213],[0.424,-0.209],[0.43,-0.207],[0.431,-0.204],[0.436,-0.207],[0.441,-0.205],[0.444,-0.209],[0.449,-0.205],[0.45,-0.207],[0.455,-0.205],[0.456,-0.157],[0.456,-0.157],[0.458,-0.064],[0.46,-0.064],[0.463,-0.058],[0.468,-0.055],[0.471,-0.049],[0.475,-0.044],[0.474,-0.042],[0.476,-0.036],[0.474,-0.029],[0.476,-0.025],[0.483,-0.02],[0.481,-0.017],[0.485,-0.014],[0.488,-0.007],[0.486,-0.003],[0.491,0.001],[0.493,0.009],[0.497,0.008],[0.498,0.018],[0.5,0.023],[0.496,0.025],[0.499,0.03],[0.496,0.035],[0.498,0.041],[0.493,0.048],[0.493,0.053],[0.488,0.058],[0.488,0.061],[0.485,0.064],[0.484,0.067],[0.486,0.069],[0.487,0.076],[0.483,0.081],[0.482,0.086],[0.486,0.089],[0.486,0.097],[0.489,0.103],[0.485,0.108],[0.488,0.111],[0.481,0.117],[0.476,0.128],[0.471,0.132],[0.478,0.144],[0.478,0.144],[0.478,0.145],[0.465,0.145],[0.455,0.148],[0.416,0.166],[0.411,0.17],[0.409,0.174],[0.405,0.175],[0.406,0.172],[0.413,0.164],[0.419,0.163],[0.421,0.159],[0.427,0.16],[0.423,0.155],[0.408,0.16],[0.404,0.159],[0.41,0.151],[0.411,0.145],[0.411,0.139],[0.406,0.137],[0.401,0.139],[0.397,0.147],[0.393,0.148],[0.39,0.144],[0.386,0.151],[0.389,0.153],[0.386,0.158],[0.389,0.161],[0.394,0.163],[0.393,0.167],[0.396,0.168],[0.396,0.18],[0.391,0.181],[0.38,0.192],[0.375,0.191],[0.375,0.197],[0.376,0.199],[0.387,0.191],[0.397,0.182],[0.401,0.18],[0.402,0.175],[0.409,0.177],[0.403,0.182],[0.386,0.194],[0.378,0.201],[0.369,0.209],[0.358,0.22],[0.353,0.22],[0.324,0.238],[0.303,0.248],[0.293,0.253],[0.285,0.258],[0.278,0.263],[0.274,0.269],[0.259,0.278],[0.246,0.288],[0.238,0.295],[0.229,0.306],[0.225,0.312],[0.218,0.323],[0.212,0.333],[0.205,0.348],[0.199,0.366],[0.198,0.381],[0.198,0.397],[0.2,0.405],[0.204,0.421],[0.207,0.431],[0.211,0.449],[0.214,0.469],[0.212,0.465],[0.211,0.454],[0.205,0.428],[0.198,0.426],[0.203,0.424],[0.196,0.404],[0.196,0.396],[0.196,0.376],[0.199,0.355],[0.204,0.341],[0.21,0.33],[0.214,0.325],[0.217,0.318],[0.219,0.315],[0.219,0.312],[0.222,0.305],[0.228,0.302],[0.239,0.286],[0.244,0.285],[0.246,0.281],[0.25,0.28],[0.261,0.271],[0.274,0.267],[0.273,0.26],[0.263,0.266],[0.26,0.269],[0.254,0.269],[0.252,0.261],[0.247,0.261],[0.244,0.271],[0.246,0.275],[0.245,0.277],[0.234,0.286],[0.227,0.284],[0.226,0.281],[0.217,0.285],[0.212,0.289],[0.218,0.292],[0.227,0.287],[0.227,0.294],[0.225,0.295],[0.214,0.313],[0.211,0.313],[0.209,0.308],[0.203,0.309],[0.202,0.307],[0.193,0.308],[0.19,0.307],[0.188,0.31],[0.191,0.313],[0.199,0.311],[0.197,0.316],[0.199,0.32],[0.208,0.324],[0.203,0.335],[0.199,0.346],[0.199,0.35],[0.195,0.358],[0.187,0.362],[0.184,0.36],[0.188,0.359],[0.189,0.354],[0.187,0.354],[0.179,0.361],[0.178,0.365],[0.185,0.366],[0.192,0.363],[0.194,0.363],[0.192,0.388],[0.19,0.404],[0.189,0.404],[0.192,0.421],[0.194,0.426],[0.194,0.433],[0.197,0.433],[0.205,0.452],[0.202,0.455],[0.204,0.467],[0.205,0.468],[0.211,0.469],[0.211,0.472],[0.215,0.471],[0.215,0.48],[0.204,0.48],[0.204,0.482],[0.196,0.484],[0.197,0.49],[0.191,0.489],[0.19,0.487],[0.184,0.486],[0.182,0.482],[0.18,0.481],[0.174,0.474],[0.165,0.473],[0.162,0.47],[0.155,0.469],[0.148,0.471],[0.143,0.469],[0.142,0.471],[0.139,0.469],[0.134,0.47],[0.125,0.468],[0.118,0.462],[0.118,0.46],[0.114,0.46],[0.108,0.454],[0.105,0.455],[0.098,0.451],[0.091,0.453],[0.085,0.445],[0.082,0.444],[0.079,0.44],[0.074,0.441],[0.068,0.437],[0.062,0.436],[0.058,0.437],[0.056,0.435],[0.058,0.43],[0.055,0.426],[0.051,0.424],[0.051,0.417],[0.049,0.414],[0.049,0.408],[0.046,0.406],[0.044,0.397],[0.04,0.393],[0.04,0.391],[0.036,0.388],[0.036,0.385],[0.033,0.381],[0.031,0.38],[0.032,0.374],[0.032,0.369],[0.033,0.367],[0.032,0.36],[0.027,0.358],[0.028,0.355],[0.024,0.354],[0.027,0.352],[0.029,0.339],[0.026,0.337],[0.027,0.332],[0.024,0.327],[0.02,0.324],[0.017,0.326],[0.015,0.323],[0.012,0.323],[0.007,0.316],[-0.001,0.309],[-0.003,0.304],[-0.003,0.299],[-0.006,0.297],[-0.005,0.293],[-0.01,0.292],[-0.012,0.285],[-0.014,0.283],[-0.016,0.278],[-0.026,0.273],[-0.033,0.264],[-0.032,0.262],[-0.037,0.254],[-0.035,0.25],[-0.038,0.247],[-0.035,0.245],[-0.039,0.243],[-0.041,0.24],[-0.04,0.237],[-0.043,0.235],[-0.043,0.232],[-0.047,0.23],[-0.048,0.223],[-0.05,0.221],[-0.05,0.215],[-0.052,0.215],[-0.054,0.208],[-0.057,0.208],[-0.058,0.2],[-0.06,0.189],[-0.067,0.183],[-0.066,0.181],[-0.068,0.176],[-0.074,0.173],[-0.075,0.17],[-0.084,0.164],[-0.088,0.156],[-0.095,0.154],[-0.097,0.15],[-0.103,0.148],[-0.102,0.145],[-0.103,0.14],[-0.106,0.145],[-0.107,0.143],[-0.107,0.137],[-0.111,0.136],[-0.114,0.128],[-0.119,0.125],[-0.123,0.126],[-0.124,0.123],[-0.127,0.125],[-0.137,0.126],[-0.142,0.123],[-0.148,0.122],[-0.154,0.122],[-0.158,0.12],[-0.164,0.122],[-0.169,0.121],[-0.174,0.116],[-0.177,0.116],[-0.183,0.112],[-0.186,0.113],[-0.19,0.122],[-0.198,0.12],[-0.202,0.123],[-0.204,0.122],[-0.214,0.124],[-0.214,0.128],[-0.218,0.131],[-0.219,0.135],[-0.221,0.135],[-0.221,0.14],[-0.224,0.142],[-0.228,0.156],[-0.231,0.156],[-0.234,0.165],[-0.231,0.167],[-0.235,0.171],[-0.242,0.172],[-0.243,0.176],[-0.25,0.182],[-0.252,0.188],[-0.261,0.187],[-0.265,0.187],[-0.269,0.184],[-0.276,0.181],[-0.279,0.178],[-0.282,0.174],[-0.286,0.17],[-0.293,0.169],[-0.298,0.166],[-0.303,0.16],[-0.307,0.157],[-0.317,0.155],[-0.33,0.146],[-0.338,0.133],[-0.344,0.132],[-0.348,0.127],[-0.353,0.123],[-0.358,0.117],[-0.36,0.108],[-0.363,0.104],[-0.367,0.094],[-0.367,0.089],[-0.368,0.082],[-0.366,0.079],[-0.366,0.071],[-0.371,0.059],[-0.377,0.051],[-0.377,0.048],[-0.379,0.034],[-0.381,0.031],[-0.384,0.03],[-0.386,0.023],[-0.391,0.022],[-0.394,0.017],[-0.397,0.016],[-0.402,0.011],[-0.405,0.011],[-0.415,0.005],[-0.415,0.002],[-0.426,-0.009],[-0.429,-0.017],[-0.432,-0.021],[-0.441,-0.026],[-0.447,-0.038],[-0.452,-0.041],[-0.453,-0.045],[-0.456,-0.048],[-0.462,-0.05],[-0.471,-0.057],[-0.473,-0.064],[-0.476,-0.066],[-0.477,-0.071],[-0.482,-0.082],[-0.487,-0.085],[-0.49,-0.084],[-0.492,-0.088],[-0.492,-0.088],[-0.498,-0.092],[-0.5,-0.099],[-0.498,-0.1],[-0.497,-0.108],[-0.407,-0.099],[-0.368,-0.095],[-0.324,-0.091],[-0.278,-0.087],[-0.228,-0.083],[-0.221,-0.177],[-0.213,-0.265],[-0.199,-0.45],[-0.196,-0.49],[-0.193,-0.49]];

// ---------- pictures ----------
function pic(m, scale, fx, fy, sx = 540, sy = 960, alpha = 1) { // image point (fx, fy) sits at screen point (sx, sy)
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, c = '3,4,6') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function glow(c, y = 960, r1 = 1100, base = INK) { fill(base); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, base); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function note(s, y = 1500, o = {}) { text(s, 540, y, 34, { font: 'mono', align: 'center', alpha: .92, ...o }); }
function label(s, y, size, a = 1, bg = INK, c = PAPER) { const w = measure(s, size, 'bold'); g.save(); g.globalAlpha *= a; g.fillStyle = bg; g.fillRect(540 - w / 2 - size * .5, y - size * 1.12, w + size, size * 1.6); text(s, 540, y, size, { font: 'bold', align: 'center', color: c }); g.restore(); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.22 - .22 * out(prog(t, t0, .25)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 50; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
const fit = (s, w, font = 'bold') => 100 * w / measure(s, 100, font); // type size that makes s exactly w wide

// ---------- paint ----------
// Outline of wet paint covering the screen down to `level`, with drips hanging off the edge.
function dripPath(level, len, seed) {
  g.beginPath(); g.moveTo(-90, -40); let x = -90, y0 = level; g.lineTo(x, y0 + 40);
  for (let i = 0; x < W + 20; i++) {
    const w = 34 + hash(seed + i * 3.1) * 46, gap = 40 + hash(seed + i * 5.7) * 78, L = len * (.12 + hash(seed + i * 9.3) ** 2 * .95), r = w / 2, y = level + 14 * Math.sin(i * 1.7 + seed), a = x + gap;
    g.bezierCurveTo(x, y0 - gap * .25, a, y - gap * .25, a, y + 40); // smooth arch between two drips
    g.lineTo(a, y + 40 + L); g.arc(a + r, y + 40 + L, r, Math.PI, 0, true); g.lineTo(a + w, y + 40); x = a + w; y0 = y;
  }
  g.lineTo(x, -40); g.closePath();
}
function wet(level, len, seed, tex, hi = '#ffd0ea', lo = 'rgba(90,0,48,.55)') { // glossy coat with that outline
  if (level < -len * 1.3 - 80) return;
  g.save(); g.shadowColor = lo; g.shadowBlur = 26; g.shadowOffsetY = 14; dripPath(level, len, seed); g.fillStyle = PINK; g.fill(); g.restore();
  g.save(); dripPath(level, len, seed); g.clip(); typeof tex === 'string' ? fill(tex) : pic(tex, 1.0, 650, 975); g.lineWidth = 16; g.strokeStyle = lo; g.stroke();
  g.translate(-7, -12); dripPath(level, len, seed); g.lineWidth = 5; g.strokeStyle = hi; g.globalAlpha = .75; g.stroke(); g.restore();
}
function surface(y, t, tex, amp = 16) { // paint filling the screen from the bottom up to y
  const p = () => { g.beginPath(); g.moveTo(-20, H + 20); for (let x = -20; x <= W + 20; x += 20) g.lineTo(x, y + amp * Math.sin(x * .011 + t * 7) + amp * .5 * Math.sin(x * .027 - t * 9)); g.lineTo(W + 20, H + 20); g.closePath(); };
  g.save(); p(); g.clip(); typeof tex === 'string' ? fill(tex) : pic(tex, 1.0, 650, 975); p(); g.lineWidth = 14; g.strokeStyle = '#ffd0ea'; g.globalAlpha = .7; g.stroke(); g.restore();
}
function pour(p, tex, hi, lo) { // falls from the top, covers everything at p = .5, runs off the bottom
  if (p < .5) wet(lerp(-420, H + 40, Math.pow(p * 2, 1.35)), 330, 5, tex, hi, lo); else surface(lerp(-60, H + 60, Math.pow(p * 2 - 1, 1.2)), p * 3, tex, 40);
}
// Paint can seen from above. full: 1 = brim, 0 = empty. cold: 0..1 turns the paint to ice.
function can(x, y, r, full = 1, { cold = 0, rot = 0, shadow = 'rgba(40,0,22,.6)', alpha = 1 } = {}) {
  const k = r / 430, ri = 366 * k, S = 892 * k; g.save(); g.globalAlpha *= alpha; g.translate(x, y); g.rotate(rot); g.imageSmoothingQuality = 'high';
  if (shadow) { g.save(); g.shadowColor = shadow; g.shadowBlur = r * .28; g.shadowOffsetX = r * .07; g.shadowOffsetY = r * .13; g.fillStyle = '#333'; g.beginPath(); g.arc(0, 0, r * .97, 0, 7); g.fill(); g.restore(); }
  g.drawImage(img.can, -S / 2, -S / 2, S, S);
  if (full < 1) { // bare metal wall and floor, smeared with what is left
    g.drawImage(emptyCan(), -ri, -ri, 2 * ri, 2 * ri);
  }
  if (full > .02) { const f = Math.pow(full, .6), s = S * f; if (full < 1) { g.beginPath(); for (let a = 0; a <= 6.4; a += .1) { const w = ri * f * (1 - (1 - f) * .22 * (1 + Math.sin(a * 3 + 1) * .6 + Math.sin(a * 5) * .4)); g.lineTo(Math.cos(a) * w, Math.sin(a) * w); } g.closePath(); g.clip(); } g.drawImage(img.paint, -s / 2, -s / 2, s, s); if (cold) { g.globalAlpha *= cold; g.drawImage(tone.paintIce, -s / 2, -s / 2, s, s); } }
  g.restore();
}
// Inside of an emptied can: dark wall, lit metal floor, a ragged ring of paint where they meet and thin smears.
function emptyCan() {
  if (tone.empty) return tone.empty; const n = 640, r = n / 2, c = layer(n, n);
  drawTo(c, () => {
    g.translate(r, r); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip(); g.fillStyle = '#26272a'; g.fillRect(-r, -r, n, n);
    const w = g.createLinearGradient(-r, -r, r, r); w.addColorStop(0, '#0d0e10'); w.addColorStop(.55, '#2b2d30'); w.addColorStop(1, '#8d9094'); g.fillStyle = w; g.fillRect(-r, -r, n, n);
    const blob = (x, y, rr, rough, seed) => { g.beginPath(); for (let a = 0; a < 6.283; a += .05) { const k = rr * (1 + rough * (Math.sin(a * 3 + seed) * .5 + Math.sin(a * 7 + seed * 2) * .3 + Math.sin(a * 13 + seed * 3) * .2)); g.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); } g.closePath(); };
    g.fillStyle = '#c4126f'; blob(-8, -8, r * .86, .07, 1); g.fill(); g.fillStyle = '#8c0a4d'; blob(-10, -10, r * .8, .03, 4); g.fill(); // film of paint on the wall
    const f = g.createLinearGradient(-r * .6, -r * .6, r * .6, r * .6); f.addColorStop(0, '#6f7276'); f.addColorStop(.5, '#d5d7d9'); f.addColorStop(.62, '#a9acb0'); f.addColorStop(1, '#7b7e82');
    g.save(); g.beginPath(); g.arc(-10, -10, r * .74, 0, 7); g.clip(); g.fillStyle = f; g.fillRect(-r, -r, n, n); g.strokeStyle = 'rgba(0,0,0,.16)'; g.lineWidth = 4; for (const k of [.6, .56]) { g.beginPath(); g.arc(-10, -10, r * k, 0, 7); g.stroke(); }
    g.fillStyle = PINK; blob(-60, 150, 120, .25, 2); g.fill(); blob(120, -150, 70, .3, 5); g.fill(); g.globalAlpha = .5; g.lineCap = 'round'; g.strokeStyle = PINK; for (let i = 0; i < 16; i++) { g.lineWidth = 3 + hash(i) * 9; g.beginPath(); g.arc(-40, -30, r * (.2 + hash(i + 3) * .46), i * .19, i * .19 + .5 + hash(i + 8) * 1.1); g.stroke(); }
    g.globalAlpha = 1; g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 44; g.filter = 'blur(16px)'; g.beginPath(); g.arc(-10, -10, r * .76, 2.4, 5.6); g.stroke(); g.filter = 'none'; g.restore();
  });
  return tone.empty = c;
}
function cracks(x, y, r, p) { // ice splitting outwards from the middle
  for (let i = 0; i < 11; i++) {
    let a = i * .571 + hash(i + 3) * .4, X = x + 14, Y = y - 20; const pts = [[X, Y]], end = r * (.7 + hash(i + 5) * .28), twigs = [];
    for (let k = 0; Math.hypot(X - x, Y - y) < end && k < 40; k++) { a += (hash(i * 17 + k) - .5) * .9; a = lerp(a, i * .571 + .2, .35); const l = 12 + hash(i * 5 + k) * 26; X += Math.cos(a) * l; Y += Math.sin(a) * l; pts.push([X, Y]); if (hash(i * 31 + k) > .7) { const b = a + (hash(i + k * 3) > .5 ? .8 : -.8), m = 26 + hash(k + i * 2) * 60; if (Math.hypot(X + Math.cos(b) * m - x, Y + Math.sin(b) * m - y) < r) twigs.push([[X, Y], [X + Math.cos(b) * m * .5, Y + Math.sin(b) * m * .5 + 6], [X + Math.cos(b) * m, Y + Math.sin(b) * m]]); } }
    g.save(); g.lineJoin = 'round'; g.translate(3, 4); stroke(pts, p, 'rgba(8,66,108,.8)', 6); g.translate(-3, -4); stroke(pts, p, '#fff', 3.5); twigs.forEach(q => stroke(q, clamp(p * 2 - 1), '#fff', 2.5)); g.restore();
  }
}
// ---------- the turning globe ----------
let earth, globeC; const GR = 300;
function globe(x, y, r, spin, spread) { // spread: radians of pink from London outwards
  const n = GR * 2, q = globeC.getContext('2d'), im = q.createImageData(n, n), d = im.data, tilt = .32, ct = Math.cos(tilt), st = Math.sin(tilt), la = .9, lx = Math.cos(la), ly = Math.sin(la);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const X = (i - GR + .5) / GR, Y = (GR - j - .5) / GR, r2 = X * X + Y * Y; if (r2 > 1) continue;
    const Z = Math.sqrt(1 - r2), Y1 = Y * ct + Z * st, Z1 = Z * ct - Y * st, lat = Math.asin(clamp(Y1, -1, 1)), lon = Math.atan2(X, Z1) + spin;
    const u = ((lon / 6.28318 + .5) % 1 + 1) % 1 * earth.width | 0, v = Math.min(earth.height - 1, (.5 - lat / 3.14159) * earth.height | 0), e = (v * earth.width + u) * 4, D = earth.data;
    const R = D[e], G = D[e + 1], Bl = D[e + 2], land = clamp((R * 1.15 - Bl + 26) / 40), lit = .3 + .85 * Math.max(0, -X * .45 + Y * .5 + Z * .74);
    const dist = Math.acos(clamp(Math.sin(lat) * ly + Math.cos(lat) * lx * Math.cos(lon), -1, 1)) + .1 * Math.sin(lat * 14 + lon * 9) + .05 * Math.sin(lon * 31), p = clamp((spread - dist) * 14), edge = p > 0 && p < 1 ? .5 : 0, L = (R + G + Bl) / 765;
    const pr = lerp(196, 255, land) + L * 30, pg = lerp(0, 120, land) + L * 60, pb2 = lerp(104, 196, land) + L * 40, o = (j * n + i) * 4, spec = Math.pow(Math.max(0, -X * .42 + Y * .46 + Z * .78), 34) * 90 * p, rim = Math.pow(1 - Z, 3) * 90;
    d[o] = lerp(R * 1.5 + 8, pr, p) * lit + spec + edge * 90 + rim; d[o + 1] = lerp(G * 1.5 + 12, pg, p) * lit + spec + edge * 80 + rim * .5; d[o + 2] = lerp(Bl * 1.5 + 20, pb2, p) * lit + spec + edge * 90 + rim * .9; d[o + 3] = 255 * clamp((1 - Math.sqrt(r2)) * GR);
  }
  q.putImageData(im, 0, 0); g.save(); g.shadowColor = '#ff2f98'; g.shadowBlur = 30 + 60 * clamp(spread / 3); g.imageSmoothingQuality = 'high'; g.drawImage(globeC, x - r, y - r, 2 * r, 2 * r); g.restore();
}
function texas(x, y, s) { g.beginPath(); TEXAS.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](x + a * s, y + b * s)); g.closePath(); }

// Hook headline: every word is on screen at 0:00, and a black box follows the voice.
const HOOK = [
  [[['Did', .06], ['the', .16]], 112, 318, 'bold'], [[['Barbie', .23]], 0, 590, 'bold'], [[['movie', .61], ['really', 1.35], ['use', 1.64], ['up', 1.96]], 104, 718, 'bold'], [[['the', 2.1], ["world's", 2.16]], 104, 838, 'bold'], [[['pink', 2.53], ['paint?', 2.84]], 0, 1030, 'bold'],
];
function hook(t) {
  const flat = HOOK.flatMap(l => l[0].map(w => w[1]));
  for (const [ws, sz, y, f] of HOOK) {
    const s = ws.map(w => w[0]).join(' '), size = sz || Math.min(330, fit(s, 940)); let x = 540 - measure(s, size, f) / 2;
    for (const [w, t0] of ws) { const n = flat[flat.indexOf(t0) + 1] ?? 3.5, on = t >= t0 && t < n, ww = measure(w, size, f); if (on) { g.fillStyle = INK; g.fillRect(x - size * .07, y - size * .8, ww + size * .14, size * 1.03); }
      g.save(); g.shadowColor = 'rgba(90,0,48,.85)'; g.shadowBlur = on ? 0 : 22; g.shadowOffsetY = on ? 0 : 5; text(w, x, y, size, { font: f, color: on ? '#ff8bcb' : '#fff' }); g.restore(); x += ww + measure(' ', size, f); }
  }
}

const scenes = [
  [0, t => { // Did the Barbie movie really use up the world's pink paint?
    pic(tone.dripDeep, 1.0 + t * .012, 650, 975); wet(130 + t * 330, 620, 2, tone.drip);
    can(540, 1432, 335 + t * 8, 1 - inout(prog(t, 1.55, 1.35)), { rot: t * .05 }); hook(t);
  }],
  [3.75, t => { // Its designer said the world ran out of pink.
    const u = t - 3.75, d = prog(t, 5.7, .5); fill('#f4f1e8'); pic(img.house, .95 + u * .012, 660, 760, 540, 1500); // the photo sits under the paper
    if (d > 0) { g.save(); g.beginPath(); g.rect(0, 1090, W, (H - 1090) * inout(d)); g.clip(); pic(tone.houseGrey, .95 + u * .012, 660, 760, 540, 1500); g.restore(); if (d < 1) { g.fillStyle = PINK; g.fillRect(0, 1090 + (H - 1090) * inout(d) - 8, W, 16); } }
    g.fillStyle = '#f4f1e8'; g.fillRect(0, 0, W, 1090); g.fillStyle = INK; g.fillRect(70, 372, 940, 5); g.fillRect(70, 385, 940, 2); g.fillRect(0, 1084, W, 12);
    line([['Its', 3.81, ink], ['designer', 3.98, { ...ink, font: 'bold' }], ['said', 4.5, ink]], 540, 325, 108, t);
    const a = fit('THE WORLD', 940), b = fit('RAN OUT', 940) * .86; slam('THE WORLD', 540, 575, a, t, 4.67, ink); slam('RAN OUT', 540, 782, b, t, 5.09, ink); const ps = b * .95, ow = measure('OF', ps, 'bold'), pw = measure('PINK', ps, 'bold'), x0 = 540 - (ow + 70 + pw) / 2, px = x0 + ow + 70; slam('OF', x0 + ow / 2, 975, ps, t, 5.59, ink);
    if (t >= 5.7) { g.fillStyle = PINK; g.fillRect(px - 26, 975 - ps * .8, pw + 52, ps * .94); slam('PINK', px + pw / 2, 975, ps, t, 5.7); }
    else text('PINK', px, 975, ps, { font: 'bold', color: '#e4dfd2' });
    text("The film's production designer, 2023", 540, 1052, 42, { font: 'bold', align: 'center', color: '#45423c' }); label('Stock photo, not the film set', 1500, 36);
  }],
  [6.5, t => { // And the paint company said: they did clean us out.
    if (t < 7.7) { const u = t - 6.5; fill('#1a000d'); pic(tone.empties, 1.12 + u * .04, 740, 1080, 540, 1060); shade(0, 820, .9, 0, '30,0,16');
      line([['And', 6.56], ['the', 6.65]], 540, 330, 110, t); line([['paint', 6.72, { font: 'bold' }], ['company', 7.04, { font: 'bold' }]], 540, 475, 146, t, .26); line([['said:', 7.4, wb]], 540, 625, 112, t);
      if (t > 6.7) { const s = 'Rosco: one company, one shade', w = measure(s, 50, 'bold'); g.fillStyle = INK; g.fillRect(540 - w / 2 - 24, 1420, w + 48, 84); text(s, 540, 1479, 50, { font: 'bold', align: 'center' }); } return; }
    fill('#ffc2e2'); const k = 1 + (t - 7.7) * .012; g.save(); g.translate(540, 1200); g.scale(k, k); g.translate(-540, -1200);
    for (let i = 0; i < 12; i++) { const c = i % 3, r = i / 3 | 0, o = (r * 3 + (r % 2 ? 2 - c : c)); can(190 + c * 350, 800 + r * 345, 158, 1 - inout(prog(t, 8.2 + o * .07, .32)), { rot: hash(i) * 6 }); } g.restore();
    g.fillStyle = '#ffc2e2'; g.fillRect(0, 0, W, 600);
    line([['“They', 7.72, ink], ['did', 8.23, ink]], 540, 330, 124, t); line([['clean', 8.57, { ...pb, font: 'bold' }], ['us', 8.86, { ...pb, font: 'bold' }], ['out”', 9.02, { ...pb, font: 'bold' }]], 540, 500, 160, t, .3);
    text("Rosco's marketing VP, 2023", 540, 594, 44, { font: 'bold', align: 'center', color: '#4a0028' });
  }],
  [9.75, t => { // But here's the catch. That paint was already running low.
    const p = inout(prog(t, 11.0, 1.5)), y = lerp(-60, 1290, p); glow('#3d0a26', 700, 1200);
    g.save(); g.globalAlpha = .9; for (let i = 0; i < 13; i++) { const yy = 260 + i * 100, on = yy > y; g.fillStyle = on ? '#fff' : i >= 10 ? PINK : 'rgba(243,243,236,.45)'; g.fillRect(70, yy, i % 3 ? 36 : 66, 6); } g.restore();
    if (p > 0) { g.save(); g.globalAlpha = .5 * (1 - prog(t, 11.6, 1.6)); shade(y - 700, y + 70, 0, .8, '255,47,152'); g.restore(); }
    surface(y, t, tone.drip, 10 + 26 * (p > 0 && p < 1));
    if (t < 11.0) { line([['But', 9.81], ["here's", 9.91]], 540, 520, 150, t); const s = fit('the catch', 900, 'serif'); slam('the catch', 540, 850, s, t, 10.2, { font: 'serif', color: '#fff', glow: DEEP }); can(540, 1330, 300, 1, { rot: t * .1 }); return; }
    if (t < 12) can(540, 1330 + 1000 * Math.pow(prog(t, 11.15, .8), 2), 300, 1, { rot: t * .1 });
    line([['That', 11.05], ['paint', 11.26], ['was', 11.57]], 540, 330, 116, t); line([['already', 11.7, wb], ['running', 12.05, wb]], 540, 480, 112, t, .42);
    if (t >= 12.39) slam('low', 540, 890, 450, t, 12.39, { color: HOT, glow: PINK });
    if (t > 11.9) { const a = prog(t, 11.9, .25); text("Rosco's fluorescent pink", 560, 1040, 66, { font: 'bold', align: 'center', alpha: a }); text('The designer later agreed:', 560, 1118, 46, { align: 'center', alpha: a }); text('it was already scarce', 560, 1174, 46, { align: 'center', alpha: a }); }
  }],
  [13.5, t => { // A freeze in Texas had damaged the ingredients. Barbie took what was left.
    const u = t - 13.5;
    if (t < 14.87) { fill('#04283f'); pic(tone.iceDark, 1 + u * .03, 650, 700, 540, 700); const k = .9 + .1 * out(prog(t, 14.15, .4));
      g.save(); g.shadowColor = '#7fd6ff'; g.shadowBlur = 60; texas(540, 960, 900 * k); g.fillStyle = ICE; g.fill(); g.restore(); g.save(); texas(540, 960, 900 * k); g.clip(); pic(tone.iceLight, 1.05, 650, 560, 540, 900); g.restore(); texas(540, 960, 900 * k); g.strokeStyle = '#fff'; g.lineWidth = 7; g.stroke();
      line([['A', 13.56], ['freeze', 13.6, { font: 'serif', k: 1.35, color: ICE }], ['in', 14.12]], 540, 380, 140, t); slam('Texas', 612, 1085, 215, t, 14.25, { color: '#04334f' }); label('February 2021', 1510, 56); return; }
    if (t < 16.65) { const c = prog(t, 14.99, .6); fill('#04283f'); pic(tone.iceDark, 1.15 + u * .03, 650, 700, 540, 760); shade(0, 760, .55, 0, '3,24,40'); can(540, 1000, 385 + u * 4, 1, { cold: c, shadow: 'rgba(0,14,26,.75)' }); cracks(540, 1000, 322, prog(t, 15.25, .55));
      line([['had', 14.74], ['damaged', 14.99, { font: 'bold', color: ICE }]], 540, 340, 132, t); line([['the', 15.44, wb], ['ingredients', 15.56, wb]], 540, 500, 124, t, .4); label('Raw materials for paint', 1510, 52); return; }
    g.fillStyle = COLD; g.fillRect(0, 0, W, H); pic(tone.iceFlood, 1.05 + (t - 16.65) * .02, 650, 950, 540, 960); const gone = inout(prog(t, 17.55, .42)), cy = 1080;
    if (gone > 0) { g.save(); g.globalAlpha = gone; g.strokeStyle = PINK; g.lineWidth = 26; g.beginPath(); g.arc(540, cy, 352, .35, 6.05); g.stroke(); g.lineWidth = 9; g.beginPath(); g.arc(548, cy + 6, 318, 2.1, 5.2); g.stroke(); g.fillStyle = PINK; for (const [a, b, r] of [[300, 330, 20], [355, 250, 11], [-330, 300, 14]]) { g.beginPath(); g.arc(540 + a, cy + b, r, 0, 7); g.fill(); } g.restore(); slam('0 left', 540, cy + 65, 200, t, 17.85); }
    can(540 + 1300 * gone, cy - 260 * gone, 385 * (.8 + .2 * out(prog(t, 16.65, .3))), 1, { rot: gone * 2, shadow: 'rgba(0,30,60,.6)' });
    line([['Barbie', 16.7, { ...pb, font: 'bold' }], ['took', 17.04]], 540, 340, 140, t, .36); line([['what', 17.3, wb], ['was', 17.42, wb], ['left', 17.58, wb]], 540, 510, 128, t, .4);
  }],
  [18.75, t => { // It didn't matter. The story went around the world. For free.
    if (t < 19.82) { pic(tone.dripDeep, 1.1 + (t - 18.75) * .05, 650, 900); shade(0, 1920, .45, .1, '40,0,22'); line([['It', 18.81], ["didn't", 18.9]], 540, 720, 210, t, .28); slam('matter.', 540, 1010, fit('matter.', 880, 'serif'), t, 19.12, { font: 'serif', color: '#ffd3ec' }); wet(80 + (t - 18.75) * 90, 240, 9, tone.drip); return; }
    glow('#4a0a2e', 1000, 1000); for (let i = 0; i < 90; i++) { g.fillStyle = PAPER; g.globalAlpha = .15 + .5 * hash(i + 60); const s = 2 + hash(i) * 4; g.fillRect(hash(i + 7) * W, hash(i + 21) * H, s, s); } g.globalAlpha = 1;
    globe(540, 1040, 405 + 25 * out(prog(t, 19.82, .4)), -.45 - (t - 19.82) * 1.25, .12 + 3.3 * inout(prog(t, 19.85, 1.65)));
    line([['The', 19.83], ['story', 19.96, { font: 'bold' }], ['went', 20.39]], 540, 320, 120, t); line([['around', 20.58, { font: 'serif', k: 1.2, color: HOT }], ['the', 20.86, { font: 'serif', k: 1.2, color: HOT }], ['world', 20.92, { font: 'serif', k: 1.2, color: HOT }]], 540, 475, 122, t, .24);
    if (t >= 21.41) { g.save(); g.translate(540, 1060); g.rotate(-.06); const k = 1.25 - .25 * out(prog(t, 21.41, .22)); g.scale(k, k); const s = t >= 21.57 ? 'For free.' : 'For'; const w = measure('For free.', 200, 'bold'); g.fillStyle = PAPER; g.fillRect(-w / 2 - 36, -150, w + 72, 220); text(s, -w / 2, 20, 200, { font: 'bold', color: INK }); g.restore(); }
  }],
  [22.75, t => { // Barbie made $1.4 billion. And its best ad was a can of paint.
    if (t < 25.65) { const u = t - 22.75; fill('#2a0018'); pic(tone.door, 1.0 + u * .025, 650, 1200, 540, 1250); shade(0, 1050, .62, 0, '60,0,34'); shade(1250, 1920, 0, .75, '40,0,22');
      line([['Barbie', 22.81, { font: 'bold' }], ['made', 23.08]], 540, 350, 150, t);
      const s = t < 23.34 ? '' : t < 23.66 ? '$1' : t < 24.02 ? '$1.' : t < 24.34 ? '$1.4' : '$1.4B', size = fit('$1.4B', 900), x = 540 - 450; if (s) { g.save(); g.shadowColor = 'rgba(80,0,44,.9)'; g.shadowBlur = 40; g.shadowOffsetY = 10; text(s, x, 750, size, { font: 'bold', color: '#fff' }); g.restore(); }
      if (t > 23.35) label('Worldwide box office', 930, 76, prog(t, 23.35, .2)); return; }
    if (t < 26.77) { glow('#4a0a2e', 900, 1100); pic(tone.brush, 1.42 + (t - 25.65) * .04, 950, 480, 540, 1330); shade(640, 1100, 1, 0, '22,3,13'); fillTop(641, '#16030d'); shade(1500, 1920, 0, .8, '22,3,13');
      line([['And', 25.67], ['its', 25.84]], 540, 420, 130, t); slam('best ad', 540, 740, fit('best ad', 900), t, 25.98, { color: '#fff', glow: PINK }); return; }
    const u = t - 26.77; pic(tone.drip, 1.0 + u * .012, 650, 975); wet(60 + u * 60, 420, 2, tone.dripHi);
    can(540, 1080, (400 - 55 * out(prog(t, 26.81, .3))) + u * 8, 1, { rot: u * .05 });
    line([['was', 26.66, bb], ['a', 26.85, bb], ['can', 26.89, { ...bb, font: 'bold' }]], 540, 380, 160, t, .4); line([['of', 27.23, bb], ['paint', 27.33, { ...bb, font: 'bold' }]], 540, 580, 160, t, .4);
    if (t > 27.65) label('Our opinion', 1512, 48, prog(t, 27.65, .3));
  }],
];
function fillTop(y, c) { g.fillStyle = c; g.fillRect(0, 0, W, y + 1); }
const enter = { 6.5: ['blocks', .3], 9.75: ['threshold', .3], 18.75: ['threshold', .3] };
const pours = [[3.75, 'drip'], [13.5, 'iceFlood'], [22.75, 'drip']], hits = [5.7, 7.7, 10.2, 14.87, 16.65, 19.82, 21.41, 24.34, 25.65, 26.79], bright = [0, 3.75, 6.5, 9.75, 13.5, 22.75];
const base = render; // the engine's player, plus paint pours over the cuts
render = t => { base(t); g = main; g.setTransform(1, 0, 0, 1, 0, 0); for (const [c, k] of pours) { const p = prog(t, c - .3, .6); if (p > 0 && p < 1) pour(p, tone[k], k === 'drip' ? '#ffd0ea' : '#fff', k === 'drip' ? 'rgba(90,0,48,.55)' : 'rgba(0,50,90,.55)'); } };

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['drip', 'empties', 'door', 'house', 'ice', 'earth', 'brush'].map(k => get(k, `photos/${k}.jpg`)), ...['can', 'paint'].map(k => get(k, `photos/${k}.webp`))]);
  tone.drip = duo(img.drip, '#8f004a', '#ff63b8', 2.2, -.02); tone.dripDeep = duo(img.drip, '#4d0028', '#d81679', 2.2, -.06); tone.dripHi = duo(img.drip, '#c70069', '#ff8fcd', 2.2, 0);
  tone.empties = duo(img.empties, '#1f000f', '#ff6fbd', 1.35, .02); tone.brush = duo(img.brush, '#1c000e', '#ff74c0', 1.35, -.02); tone.houseGrey = duo(img.house, '#15161a', '#d9d9d4', 1.1); tone.door = duo(img.door, '#4a0029', '#ff8ccb', 1.7, .16);
  tone.iceDark = duo(img.ice, '#021a2b', '#4fb4e6', 1.2, -.08); tone.iceLight = duo(img.ice, '#5bb7e2', '#ffffff', 1.3, .12); tone.iceFlood = duo(img.ice, '#0b6aa8', '#6fcdf5', 1.1, -.05); tone.paintIce = (() => { const c = layer(img.paint.width, img.paint.height), q = c.getContext('2d'); q.drawImage(img.paint, 0, 0); const im = q.getImageData(0, 0, c.width, c.height), d = im.data; for (let i = 0; i < d.length; i += 4) { const l = clamp((d[i] - 176) / 79); d[i] = lerp(40, 205, l); d[i + 1] = lerp(130, 240, l); d[i + 2] = lerp(185, 255, l); } q.putImageData(im, 0, 0); return c; })();
  const e = layer(img.earth.width, img.earth.height); e.getContext('2d').drawImage(img.earth, 0, 0); earth = e.getContext('2d').getImageData(0, 0, e.width, e.height); globeC = layer(GR * 2, GR * 2);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
