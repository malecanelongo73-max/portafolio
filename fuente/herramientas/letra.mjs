/**
 * Dibuja la letra MALDINOVAA y la guarda como fuente web.
 * Uso: node herramientas/letra.mjs  →  src/letras/maldinovaa.woff
 *
 * Cada letra son trazos con grosor variable [x, y, radio]: gruesos en las puntas y
 * delgados en la cintura, con las proporciones medidas en el logotipo original.
 * Solo hay mayúsculas; las minúsculas usan el mismo dibujo.
 */
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const SALIDA = process.argv[2] ?? new URL('../src/letras/maldinovaa.woff', import.meta.url);
const EM = 1000, CAP = 700;

/* ---------- Formas: funciones que dan la distancia al borde (negativo = adentro) ---------- */
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const U = (k, ...f) => (x, y) => { let d = 1e9; for (const g of f) d = d > 1e8 ? g(x, y) : smin(d, g(x, y), k); return d; };
const menos = (k, a, ...b) => (x, y) => { let d = a(x, y); for (const g of b) d = -smin(-d, g(x, y), k); return d; };
const corta = (k, a, b) => (x, y) => -smin(-a(x, y), -b(x, y), k);
const derecha = (v) => (x) => v - x;
const E = (cx, cy, rx, ry, p = 2.15) => (x, y) => (((Math.abs((x - cx) / rx)) ** p + (Math.abs((y - cy) / ry)) ** p) ** (1 / p) - 1) * Math.min(rx, ry);
/** Trazo suave que pasa por los puntos [x, y, radio]. */
const S = (...p) => {
  const c = [], q = [p[0], ...p, p.at(-1)];
  for (let i = 1; i < q.length - 2; i++) {
    const [a, b, d, e] = [q[i - 1], q[i], q[i + 1], q[i + 2]], n = Math.ceil(Math.hypot(d[0] - b[0], d[1] - b[1]) / 7) || 1;
    for (let j = 0; j <= n; j++) {
      const t = j / n;
      c.push([0, 1, 2].map((m) => 0.5 * (2 * b[m] + (d[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * d[m] - e[m]) * t * t + (3 * b[m] - a[m] - 3 * d[m] + e[m]) * t ** 3)));
    }
  }
  return (x, y) => { let m = 1e9; for (const [a, b, r] of c) { const v = Math.hypot(x - a, y - b) - r; if (v < m) m = v; } return m; };
};
const mueve = (f, dx, dy) => (x, y) => f(x - dx, y - dy);
const gira = (f, w, alto) => (x, y) => f(w - x, alto - y);
const K = 30;

/* ---------- Letras: [ancho, forma] ---------- */
const palo = (x, t = 104, m = 66, b = 112) => S([x, CAP - t, t], [x + (x < 200 ? 12 : -12), 350, m], [x, b, b]);
const panza = (cx, cy, rx, ry, desde = 80) => corta(40, E(cx, cy, rx, ry), derecha(desde));

const G = {};
G.A = [436, menos(16, U(K, S([222, 592, 106], [160, 370, 66], [96, 96, 96]), S([228, 592, 106], [294, 370, 68], [360, 98, 98]), S([170, 268, 54], [286, 268, 54])), S([227, 446, 14], [227, 392, 30], [227, 354, 38]))];
G.B = [436, menos(14, U(K, S([104, 596, 102], [122, 350, 86], [104, 104, 104]), panza(190, 524, 206, 178, 116), panza(196, 190, 240, 192, 116)), E(208, 520, 38, 58), E(216, 196, 46, 66))];
const c = S([344, 512, 84], [304, 596, 92], [210, 616, 84], [110, 520, 80], [80, 350, 76], [108, 180, 82], [212, 86, 86], [312, 108, 94], [350, 190, 84]);
G.C = [428, c];
G.D = [444, menos(14, U(K, S([104, 596, 104], [134, 350, 84], [106, 106, 106]), panza(176, 350, 266, 348, 124)), corta(24, E(214, 356, 82, 122), derecha(176)))];
G.E = [418, U(K, S([106, 594, 104], [110, 350, 74], [108, 108, 108]), S([110, 616, 84], [230, 624, 70], [324, 598, 88]), S([110, 352, 60], [200, 352, 58], [268, 354, 72]), S([110, 84, 84], [230, 78, 76], [326, 104, 96]))];
G.F = [404, U(K, S([106, 594, 104], [112, 350, 70], [108, 116, 116]), S([110, 616, 84], [230, 624, 70], [318, 596, 90]), S([110, 340, 60], [196, 340, 58], [264, 342, 74]))];
G.G = [446, U(K, S([350, 528, 80], [304, 602, 88], [210, 618, 82], [108, 520, 78], [78, 350, 74], [106, 180, 80], [206, 84, 84], [296, 98, 88]), S([264, 308, 52], [340, 296, 78], [352, 180, 78], [350, 96, 90]))];
G.H = [468, U(K, palo(104), palo(364), S([120, 356, 60], [234, 350, 50], [348, 356, 60]))];
const i = S([110, 520, 102], [110, 330, 68], [112, 112, 112]);
G.I = [220, U(6, i, E(112, 748, 102, 98))];
G.J = [388, S([282, 596, 104], [276, 380, 82], [258, 190, 98], [170, 92, 90], [82, 130, 80], [66, 230, 62])];
G.K = [462, U(K, palo(104), S([140, 330, 58], [236, 440, 70], [350, 596, 102]), S([180, 390, 60], [270, 250, 82], [356, 108, 106]))];
G.L = [396, U(24, S([104, 594, 104], [132, 380, 68], [132, 200, 82], [122, 110, 110]), S([122, 104, 104], [226, 84, 84], [306, 130, 86], [330, 262, 62]))];
G.M = [636, U(22, S([176, 588, 110], [162, 360, 76], [116, 122, 122]), S([462, 588, 110], [476, 360, 76], [524, 120, 120]), S([186, 584, 92], [246, 390, 80], [314, 176, 52]), S([452, 584, 92], [388, 390, 80], [320, 176, 52]))];
G.N = [492, U(16, S([102, 598, 100], [116, 350, 66], [102, 102, 102]), S([392, 598, 100], [376, 350, 66], [392, 102, 102]), S([112, 604, 92], [246, 350, 84], [380, 106, 92]))];
G.O = [440, menos(4, E(220, 350, 220, 354, 2.2), E(220, 356, 70, 138, 2.1))];
G.P = [424, menos(14, U(K, S([104, 596, 102], [118, 350, 74], [108, 116, 116]), panza(192, 484, 232, 218, 116)), E(214, 490, 46, 74))];
G.Q = [500, U(20, menos(4, E(220, 350, 220, 354, 2.2), E(220, 366, 70, 134, 2.1)), S([262, 200, 40], [336, 100, 66], [424, 40, 74]))];
G.R = [450, menos(14, U(K, S([104, 596, 102], [116, 350, 72], [106, 110, 110]), panza(192, 494, 230, 208, 116), S([220, 330, 80], [290, 220, 78], [348, 110, 110])), E(212, 500, 44, 66))];
G.S = [420, S([330, 520, 82], [282, 606, 88], [184, 614, 86], [98, 526, 92], [146, 404, 90], [270, 312, 90], [322, 188, 98], [234, 90, 90], [126, 92, 92], [76, 178, 76])];
G.T = [440, U(K, S([92, 598, 92], [220, 626, 72], [348, 598, 92]), S([220, 590, 80], [220, 360, 68], [220, 116, 116]))];
G.U = [452, S([104, 596, 104], [106, 350, 78], [128, 176, 90], [226, 96, 96], [324, 176, 90], [346, 350, 78], [348, 596, 104])];
G.V = [474, U(20, S([104, 594, 104], [152, 360, 84], [232, 110, 106]), S([370, 594, 104], [320, 360, 84], [240, 110, 106]))];
G.W = [660, U(18, S([104, 594, 104], [142, 360, 82], [208, 108, 100]), S([212, 112, 92], [272, 320, 70], [328, 520, 60]), S([332, 520, 60], [388, 320, 70], [448, 112, 92]), S([556, 594, 104], [518, 360, 82], [452, 108, 100]))];
G.X = [458, U(22, S([104, 594, 104], [226, 352, 80], [350, 106, 106]), S([350, 594, 102], [226, 352, 80], [106, 106, 106]))];
G.Y = [456, U(22, S([104, 596, 102], [158, 440, 82], [226, 300, 84]), S([352, 596, 102], [296, 440, 82], [230, 300, 84]), S([228, 330, 84], [228, 110, 110]))];
G.Z = [440, U(26, S([92, 598, 88], [210, 618, 76], [330, 600, 92]), S([330, 588, 86], [216, 350, 78], [112, 116, 94]), S([112, 100, 98], [230, 80, 78], [342, 104, 98]))];

/* Acentos */
const tilde = (x) => S([x - 22, 772, 34], [x + 44, 838, 50]);
const con = (l, f) => [G[l][0], U(4, G[l][1], f)];
G['Á'] = con('A', tilde(216)); G['É'] = con('E', tilde(200)); G['Ó'] = con('O', tilde(214)); G['Ú'] = con('U', tilde(222));
G['Í'] = [220, U(4, i, S([88, 700, 34], [154, 770, 52]))];
G['Ü'] = con('U', U(4, E(142, 790, 62, 60), E(310, 790, 62, 60)));
G['Ñ'] = con('N', S([128, 768, 34], [196, 804, 44], [290, 768, 46], [366, 808, 34]));

/* Números */
G['0'] = [430, menos(4, E(215, 350, 215, 354, 2.2), E(215, 356, 66, 142, 2.1))];
G['1'] = [292, U(26, S([172, 592, 104], [176, 350, 70], [176, 114, 114]), S([150, 620, 76], [70, 540, 62]))];
G['2'] = [426, U(26, S([90, 508, 84], [140, 604, 88], [240, 614, 86], [318, 510, 92], [260, 360, 82], [120, 130, 90]), S([112, 98, 98], [230, 80, 78], [330, 104, 96]))];
G['3'] = [420, U(20, S([84, 540, 78], [150, 616, 84], [250, 604, 88], [308, 510, 82], [262, 398, 66], [196, 366, 46]), S([196, 366, 46], [276, 330, 72], [324, 200, 92], [244, 92, 92], [140, 90, 90], [78, 170, 74]))];
G['4'] = [456, menos(12, U(22, S([302, 594, 104], [308, 350, 82], [306, 108, 108]), S([270, 600, 90], [170, 440, 74], [96, 280, 78]), S([92, 250, 88], [230, 238, 70], [380, 240, 72])), E(204, 372, 26, 48))];
G['5'] = [420, U(20, S([126, 600, 96], [220, 620, 74], [318, 606, 84]), S([110, 590, 82], [98, 420, 70]), S([98, 400, 66], [200, 424, 74], [306, 330, 94], [316, 190, 98], [224, 88, 88], [120, 92, 92], [74, 176, 72]))];
G['6'] = [434, menos(14, U(26, S([320, 600, 88], [190, 520, 90], [92, 330, 88]), E(217, 224, 217, 228)), E(220, 218, 50, 72))];
G['7'] = [412, U(24, S([92, 598, 90], [200, 620, 76], [310, 598, 94]), S([310, 590, 86], [226, 350, 78], [170, 110, 110]))];
G['8'] = [430, menos(12, U(30, E(215, 522, 184, 180), E(215, 192, 215, 194)), E(215, 526, 42, 58), E(215, 192, 48, 64))];
G['9'] = [434, gira(G['6'][1], 434, CAP)];

/* Signos */
const punto = E(86, 86, 86, 86);
G['.'] = [172, punto];
G[','] = [172, U(20, punto, S([100, 60, 56], [66, -70, 30]))];
G[':'] = [172, U(4, punto, E(86, 400, 86, 86))];
G['!'] = [206, U(4, S([104, 604, 98], [104, 330, 58]), E(104, 100, 94, 94))];
G['¡'] = [206, mueve(gira(G['!'][1], 208, CAP), 0, -90)];
G['?'] = [404, U(4, S([80, 516, 78], [130, 606, 86], [232, 616, 84], [312, 520, 90], [270, 400, 82], [208, 322, 62]), E(200, 98, 92, 92))];
G['¿'] = [404, mueve(gira(G['?'][1], 404, CAP), 0, -90)];
G['-'] = [300, S([72, 330, 66], [150, 322, 56], [228, 330, 66])];
G['/'] = [360, S([290, 640, 70], [180, 350, 54], [72, 50, 72])];
G['+'] = [420, U(20, S([76, 330, 66], [210, 330, 52], [344, 330, 66]), S([210, 466, 66], [210, 330, 52], [210, 196, 66]))];
G['&'] = [520, menos(12, U(22, E(214, 540, 162, 164), E(196, 192, 196, 196), S([190, 420, 70], [300, 240, 78], [410, 100, 102]), S([420, 330, 74], [360, 210, 60])), E(214, 548, 40, 50), E(188, 194, 48, 62))];
G["'"] = [150, S([76, 640, 70], [70, 510, 34])];
G['’'] = G["'"];
G[' '] = [205, null];

/* ---------- Contorno: cuadrícula → línea → curva ---------- */
const PASO = 5;
function contornos(f, w) {
  const x0 = -60, y0 = -260, nx = Math.ceil((w + 120) / PASO), ny = Math.ceil(1240 / PASO), v = new Float64Array((nx + 1) * (ny + 1));
  for (let j = 0; j <= ny; j++) for (let q = 0; q <= nx; q++) v[j * (nx + 1) + q] = f(x0 + q * PASO, y0 + j * PASO);
  const en = (q, j) => v[j * (nx + 1) + q], sig = new Map(), pt = new Map();
  const borde = (q, j, l) => {
    const [a, b, c2, d] = [[q, j, q + 1, j], [q + 1, j, q + 1, j + 1], [q, j + 1, q + 1, j + 1], [q, j, q, j + 1]][l];
    const id = `${a},${b},${c2},${d}`;
    if (!pt.has(id)) { const m = en(a, b), n = en(c2, d), t = m / (m - n); pt.set(id, [x0 + (a + (c2 - a) * t) * PASO, y0 + (b + (d - b) * t) * PASO]); }
    return id;
  };
  const T = { 1: [[3, 0]], 2: [[0, 1]], 3: [[3, 1]], 4: [[1, 2]], 5: [[3, 0], [1, 2]], 6: [[0, 2]], 7: [[3, 2]], 8: [[2, 3]], 9: [[2, 0]], 10: [[0, 1], [2, 3]], 11: [[2, 1]], 12: [[1, 3]], 13: [[1, 0]], 14: [[0, 3]] };
  for (let j = 0; j < ny; j++) for (let q = 0; q < nx; q++) {
    const n = (en(q, j) < 0) | ((en(q + 1, j) < 0) << 1) | ((en(q + 1, j + 1) < 0) << 2) | ((en(q, j + 1) < 0) << 3);
    for (const [a, b] of T[n] ?? []) sig.set(borde(q, j, a), borde(q, j, b));
  }
  const salen = [];
  while (sig.size) {
    const ini = sig.keys().next().value, l = []; let id = ini;
    while (sig.has(id)) { l.push(pt.get(id)); const s = sig.get(id); sig.delete(id); id = s; }
    if (l.length > 12) salen.push(l);
  }
  return salen;
}
/** Suaviza y deja más puntos donde la línea dobla más. */
function curva(l) {
  let p = l;
  for (let v = 0; v < 26; v++) p = p.map((a, n) => { const b = p[(n + p.length - 1) % p.length], d = p[(n + 1) % p.length]; return [(a[0] * 2 + b[0] + d[0]) / 4, (a[1] * 2 + b[1] + d[1]) / 4]; });
  const n = p.length, H = 3, ang = p.map((a, q) => { const b = p[(q + n - H) % n], d = p[(q + H) % n]; let t = Math.atan2(d[1] - a[1], d[0] - a[0]) - Math.atan2(a[1] - b[1], a[0] - b[0]); t = Math.atan2(Math.sin(t), Math.cos(t)); return Math.abs(t) / H; });
  const peso = p.map((a, q) => ang[q] / 0.26 + Math.hypot(p[(q + 1) % n][0] - a[0], p[(q + 1) % n][1] - a[1]) / 84), total = peso.reduce((a, b) => a + b), cu = Math.max(8, Math.round(total)), paso = total / cu, r = [];
  let ac = 0, meta = 0;
  for (let q = 0; q < n && r.length < cu; q++) { if (ac >= meta) { r.push(p[q].map(Math.round)); meta += paso; } ac += peso[q]; }
  return r;
}

const nombres = Object.keys(G), glifos = [{ ancho: 400, cont: [], perfil: null }];
for (const n of nombres) {
  const [w, f] = G[n], crudo = f ? contornos(f, w) : [];
  const xs = crudo.flat().map((p) => p[0]), min = xs.length ? Math.min(...xs) : 0, max = xs.length ? Math.max(...xs) : w, AIRE = 18;
  const cont = crudo.map((l) => curva(l).map(([x, y]) => [Math.round(x - min + AIRE), y]));
  /* Perfil izquierdo y derecho cada 20 unidades, para acercar las letras entre sí */
  const izq = [], der = [];
  if (f) for (let y = 10; y < CAP; y += 20) {
    let a = 1e4, b = -1e4;
    for (const l of crudo) for (const [x, yy] of l) if (Math.abs(yy - y) < 12) { a = Math.min(a, x); b = Math.max(b, x); }
    izq.push(a - min + AIRE); der.push(max + AIRE - b);
  }
  glifos.push({ n, ancho: f ? Math.round(max - min + 2 * AIRE) : w, cont, izq, der });
}

/* ---------- Pares: cada letra se arrima hasta quedar a la misma distancia ---------- */
const pares = [];
glifos.forEach((a, m) => glifos.forEach((b, n) => {
  if (!a.izq?.length || !b.izq?.length) return;
  const g = a.der.map((d, q) => Math.min(d + b.izq[q], 190)).filter((d) => d < 1e4), min = Math.min(...a.der.map((d, q) => d + b.izq[q])), media = g.reduce((x, y) => x + y, 0) / g.length;
  const k = Math.round(Math.max(38 - min, Math.min(82 - media, 20), -150));
  if (Math.abs(k) >= 6) pares.push([m, n, k]);
}));

/* ---------- Archivo TrueType dentro de WOFF ---------- */
const buf = (n, f) => { const b = Buffer.alloc(n); f?.(b); return b; };
const u16 = (...v) => buf(v.length * 2, (b) => v.forEach((x, q) => b.writeUInt16BE(x & 0xffff, q * 2)));
const u32 = (...v) => buf(v.length * 4, (b) => v.forEach((x, q) => b.writeUInt32BE(x >>> 0, q * 4)));
const caja = (c) => { const p = c.flat(); return p.length ? [Math.min(...p.map((a) => a[0])), Math.min(...p.map((a) => a[1])), Math.max(...p.map((a) => a[0])), Math.max(...p.map((a) => a[1]))] : [0, 0, 0, 0]; };
const datos = glifos.map(({ cont }) => {
  if (!cont.length) return Buffer.alloc(0);
  /* Todo punto es de control; el primero de cada línea va sobre la curva */
  const ls = cont.map((l) => { const a = l.at(-1), b = l[0]; return [[Math.round((a[0] + b[0]) / 2), Math.round((a[1] + b[1]) / 2), 1], ...l.map(([x, y]) => [x, y, 0])].reverse(); });
  let n = -1; const fin = ls.map((l) => (n += l.length)), marcas = [], X = [], Y = []; let px = 0, py = 0;
  for (const [x, y, on] of ls.flat()) {
    const dx = x - px, dy = y - py; let m = on; px = x; py = y;
    if (dx === 0) m |= 16; else if (Math.abs(dx) < 256) { m |= 2 | (dx > 0 ? 16 : 0); X.push(Buffer.from([Math.abs(dx)])); } else X.push(u16(dx));
    if (dy === 0) m |= 32; else if (Math.abs(dy) < 256) { m |= 4 | (dy > 0 ? 32 : 0); Y.push(Buffer.from([Math.abs(dy)])); } else Y.push(u16(dy));
    marcas.push(m);
  }
  const g = Buffer.concat([u16(ls.length, ...caja(cont)), u16(...fin), u16(0), Buffer.from(marcas), ...X, ...Y]);
  return Buffer.concat([g, Buffer.alloc((4 - (g.length % 4)) % 4)]);
});
const cajas = glifos.filter((g) => g.cont.length).map((g) => caja(g.cont)), total = [Math.min(...cajas.map((c2) => c2[0])), Math.min(...cajas.map((c2) => c2[1])), Math.max(...cajas.map((c2) => c2[2])), Math.max(...cajas.map((c2) => c2[3]))];
const SUBE = 900, BAJA = 200, anchoMax = Math.max(...glifos.map((g) => g.ancho));
let pos = 0; const loca = [0, ...datos.map((d) => (pos += d.length))];
const mapa = new Map();
nombres.forEach((n, q) => { mapa.set(n.codePointAt(0), q + 1); const m = n.toLowerCase(); if (m !== n && m.length === 1) mapa.set(m.codePointAt(0), q + 1); });
mapa.set(0xa0, nombres.indexOf(' ') + 1);
const cods = [...mapa.keys()].sort((a, b) => a - b), seg = [...cods.map((x) => [x, mapa.get(x) - x]), [0xffff, 1]], pot = 2 ** Math.floor(Math.log2(seg.length));
const cmap4 = Buffer.concat([u16(4, 16 + seg.length * 8, 0, seg.length * 2, pot * 2, Math.log2(pot), (seg.length - pot) * 2), u16(...seg.map((s) => s[0])), u16(0), u16(...seg.map((s) => s[0])), u16(...seg.map((s) => s[1])), u16(...seg.map(() => 0))]);
const textos = [[1, 'MALDINOVAA'], [2, 'Regular'], [3, 'MALDINOVAA 1.0'], [4, 'MALDINOVAA'], [5, 'Version 1.0'], [6, 'MALDINOVAA-Regular']].map(([n, t]) => [n, Buffer.from(t, 'utf16le').swap16()]);
let o = 0; const nombre = Buffer.concat([u16(0, textos.length, 6 + textos.length * 12), ...textos.map(([n, t]) => { const r = u16(3, 1, 0x409, n, t.length, o); o += t.length; return r; }), ...textos.map((t) => t[1])]);
pares.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
const pk = 2 ** Math.floor(Math.log2(pares.length));
const OS2 = Buffer.concat([u16(4, Math.round(glifos.reduce((a, g) => a + g.ancho, 0) / glifos.length), 800, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, 50, 300, 0), Buffer.alloc(10), u32(3, 0, 0, 0), Buffer.from('MLDN'), u16(0x40, cods[0], cods.at(-1), SUBE, -BAJA, 0, SUBE, BAJA), u32(1, 0), u16(CAP, CAP, 0, 32, 2)]);
const tablas = {
  'OS/2': OS2,
  cmap: Buffer.concat([u16(0, 1, 3, 1), u32(12), cmap4]),
  glyf: Buffer.concat(datos),
  head: Buffer.concat([u32(0x00010000, 0x00010000, 0, 0x5f0f3cf5), u16(0x000b, EM), u32(0, 3913056000, 0, 3913056000), u16(...total, 0, 8, 2, 1, 0)]),
  hhea: Buffer.concat([u32(0x00010000), u16(SUBE, -BAJA, 0, anchoMax, total[0], 0, total[2], 1, 0, 0, 0, 0, 0, 0, 0, glifos.length)]),
  hmtx: Buffer.concat(glifos.map((g) => u16(g.ancho, caja(g.cont)[0]))),
  kern: Buffer.concat([u16(0, 1, 0, 14 + pares.length * 6, 1, pares.length, pk * 6, Math.log2(pk), (pares.length - pk) * 6), ...pares.map((p) => u16(...p))]),
  loca: u32(...loca),
  maxp: Buffer.concat([u32(0x00010000), u16(glifos.length, Math.max(...glifos.map((g) => g.cont.reduce((a, l) => a + l.length + 1, 0))), Math.max(...glifos.map((g) => g.cont.length)), 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)]),
  name: nombre,
  post: Buffer.concat([u32(0x00030000, 0), u16(-100, 50), u32(0, 0, 0, 0, 0)]),
};
const rell = (b) => Buffer.concat([b, Buffer.alloc((4 - (b.length % 4)) % 4)]);
const suma = (b) => { const r = rell(b); let s = 0; for (let q = 0; q < r.length; q += 4) s = (s + r.readUInt32BE(q)) >>> 0; return s; };
const T = Object.keys(tablas).sort(), nt = T.length, p2 = 2 ** Math.floor(Math.log2(nt));
let off = 12 + nt * 16; const dir = T.map((t) => { const r = Buffer.concat([Buffer.from(t.padEnd(4)), u32(suma(tablas[t]), off, tablas[t].length)]); off += rell(tablas[t]).length; return r; });
const cab = Buffer.concat([u32(0x00010000), u16(nt, p2 * 16, Math.log2(p2), (nt - p2) * 16), ...dir]);
tablas.head.writeUInt32BE((0xb1b0afba - (T.reduce((s, t) => (s + suma(tablas[t])) >>> 0, suma(cab)))) >>> 0, 8);
let w0 = 44 + nt * 20; const partes = [], wdir = T.map((t) => {
  const z = deflateSync(tablas[t], { level: 9 }), d = z.length < tablas[t].length ? z : tablas[t], sc = t === 'head' ? (() => { const h = Buffer.from(tablas.head); h.writeUInt32BE(0, 8); return suma(h); })() : suma(tablas[t]);
  const r = Buffer.concat([Buffer.from(t.padEnd(4)), u32(w0, d.length, tablas[t].length, sc)]); partes.push(rell(d)); w0 += rell(d).length; return r;
});
const woff = Buffer.concat([Buffer.from('wOFF'), u32(0x00010000, w0), u16(nt, 0), u32(off), u16(1, 0), u32(0, 0, 0, 0, 0), ...wdir, ...partes]);
writeFileSync(SALIDA, woff);
console.log(`${nombres.length} dibujos, ${pares.length} pares, ${(woff.length / 1024).toFixed(1)} KB`);
