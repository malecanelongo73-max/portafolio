/**
 * Pasa el sitio ya compilado (dist/) a la raíz del repositorio, que es lo que publica GitHub Pages.
 * Solo reemplaza lo que generó una publicación anterior; no toca .git, fuente/ ni README.md.
 * No sube nada: para publicar hacen falta "git commit" y "git push" (ver README).
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url)), raiz = join(aqui, '..'), dist = join(aqui, 'dist'), lista = join(aqui, '.publicado.json');
if (!existsSync(join(dist, 'index.html'))) throw new Error('Falta compilar: npm run build');

const intocables = new Set(['.git', '.gitignore', '.nojekyll', 'fuente', 'README.md']);
const nuevos = readdirSync(dist).filter((n) => !intocables.has(n));
const viejos = existsSync(lista) ? JSON.parse(readFileSync(lista, 'utf8')) : [];
for (const n of viejos) if (!intocables.has(n) && !n.includes('..') && !n.includes('/')) rmSync(join(raiz, n), { recursive: true, force: true });
for (const n of nuevos) cpSync(join(dist, n), join(raiz, n), { recursive: true });
writeFileSync(join(raiz, '.nojekyll'), '');
writeFileSync(lista, JSON.stringify(nuevos, null, 1));
console.log(`Listo: ${nuevos.length} elementos en la raíz. Falta subirlos con git.`);
