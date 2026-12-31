/**
 * Pasa el sitio ya compilado a las carpetas que publica GitHub Pages:
 *   dist/        a la raíz de este repositorio (malecanelongo73-max.github.io/portafolio)
 *   dist-marca/  a la carpeta vecina 03-Portafolio-marca (maldinovaa.github.io)
 * Solo reemplaza lo que generó una publicación anterior; no toca .git, fuente/ ni README.md.
 * No sube nada: para publicar hacen falta "git commit" y "git push" en cada carpeta (ver README).
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url)), lista = join(aqui, '.publicado.json');
const destinos = [['dist', join(aqui, '..')], ['dist-marca', join(aqui, '..', '..', '03-Portafolio-marca')]];
const intocables = new Set(['.git', '.gitignore', '.nojekyll', 'fuente', 'README.md']);
const viejos = existsSync(lista) ? JSON.parse(readFileSync(lista, 'utf8')) : [];
let nuevos = [];

for (const [carpeta, raiz] of destinos) {
  const dist = join(aqui, carpeta);
  if (!existsSync(join(dist, 'index.html'))) throw new Error('Falta compilar: npm run publicar');
  if (!existsSync(join(raiz, '.git'))) { console.log(`Se salta ${carpeta}: no está el repositorio en ${raiz}`); continue; }
  nuevos = readdirSync(dist).filter((n) => !intocables.has(n));
  for (const n of viejos) if (!intocables.has(n) && !n.includes('..') && !n.includes('/')) rmSync(join(raiz, n), { recursive: true, force: true });
  for (const n of nuevos) cpSync(join(dist, n), join(raiz, n), { recursive: true });
  writeFileSync(join(raiz, '.nojekyll'), '');
  console.log(`Listo: ${nuevos.length} elementos en ${raiz}. Falta subirlos con git.`);
}
writeFileSync(lista, JSON.stringify(nuevos, null, 1));
