/**
 * Arma los carteles del carrete de la portada (src/img/carrete/, 720 x 960).
 * Son recortes de los trabajos que ya están en src/img. Uso: node herramientas/carteles.mjs
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const img = join(dirname(fileURLToPath(import.meta.url)), '../src/img'), W = 720, H = 960;
mkdirSync(join(img, 'carrete'), { recursive: true });
const guarda = (s, nombre) => s.webp({ quality: 86 }).toFile(join(img, 'carrete', `${nombre}.webp`));
/** Recorte directo: [x, y, ancho]; el alto sale de la proporción 3:4. */
const recorte = (de, nombre, [left, top, width]) => guarda(sharp(join(img, `${de}.webp`)).extract({ left, top, width, height: Math.round(width * 4 / 3) }).resize(W, H), nombre);
/** Un celular inclinado sobre un color de la propia app. */
async function celular(de, nombre, fondo, { ancho = 520, giro = -9, x = 0, y = 0 } = {}) {
  const alto = Math.round(ancho * 844 / 390), m = Math.round(ancho * 0.026), r = ancho * 0.15;
  const pantalla = await sharp(join(img, `${de}.webp`)).resize(ancho - 2 * m, alto - 2 * m, { fit: 'cover', position: 'top' })
    .composite([{ input: Buffer.from(`<svg width="${ancho - 2 * m}" height="${alto - 2 * m}"><rect width="100%" height="100%" rx="${r - m}"/></svg>`), blend: 'dest-in' }]).png().toBuffer();
  const aparato = await sharp(Buffer.from(`<svg width="${ancho}" height="${alto}"><rect x="1" y="1" width="${ancho - 2}" height="${alto - 2}" rx="${r}" fill="#141015" stroke="#4a3f45" stroke-width="2"/></svg>`))
    .composite([{ input: pantalla, left: m, top: m }]).png().toBuffer();
  const girado = await sharp(aparato).rotate(giro, { background: '#0000' }).png().toBuffer({ resolveWithObject: true });
  // Lienzo grande para que el celular pueda salirse del cartel, y luego el recorte
  const lienzo = await sharp({ create: { width: 2400, height: 2400, channels: 4, background: fondo } })
    .composite([{ input: girado.data, left: 1200 - Math.round(girado.info.width / 2) + x, top: 1200 - H / 2 + y }]).png().toBuffer();
  return guarda(sharp(lienzo).extract({ left: 1200 - W / 2, top: 1200 - H / 2, width: W, height: H }), nombre);
}

/** Una pieza centrada sobre un color liso. */
const pieza = async (de, nombre, fondo, { ancho, top, corte }) => {
  const s = sharp(join(img, `${de}.webp`));
  return guarda(sharp({ create: { width: W, height: H, channels: 3, background: fondo } })
    .composite([{ input: await (corte ? s.extract(corte) : s).resize({ width: ancho }).toBuffer(), left: Math.round((W - ancho) / 2), top }]), nombre);
};

await Promise.all([
  pieza('hilo-terco/cel-inicio', 'hilo-terco-1', '#cbddea', { ancho: 720, top: 84, corte: { left: 0, top: 338, width: 780, height: 900 } }),
  pieza('hilo-terco/disenos/12', 'hilo-terco-2', '#d9452c', { ancho: 700, top: 86 }),
  recorte('retoka/pantalla', 'retoka-1', [0, 0, 700]),
  celular('retoka/pantalla', 'retoka-2', '#c3f53b', { y: 74, x: 10 }),
  recorte('ingles/pantalla', 'ingles-en-iphone-1', [38, 0, 624]),
  celular('ingles/pantalla', 'ingles-en-iphone-2', '#2f6db3', { giro: 9, y: 74, x: -10 }),
  recorte('piknik/cartel', 'piknik-1', [20, 0, 1260]),
  pieza('piknik/logo', 'piknik-2', '#f3efe3', { ancho: 640, top: 205 }),
  recorte('sierra/cel-portada', 'recorridos-en-bici-1', [0, 150, 780]),
  recorte('sierra/pc-portada', 'recorridos-en-bici-2', [985, 105, 727]),
]);
console.log('Carteles listos');
