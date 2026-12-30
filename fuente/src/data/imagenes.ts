import type { ImageMetadata } from 'astro';

const todas = import.meta.glob<{ default: ImageMetadata }>('/src/img/**/*.{webp,png,jpg}', { eager: true });

/** imagen('patio/pc-dia') → src/img/patio/pc-dia.webp. Si el archivo no existe, la compilación se detiene y lo dice. */
export function imagen(nombre: string): ImageMetadata {
  for (const ext of ['webp', 'png', 'jpg']) {
    const m = todas[`/src/img/${nombre}.${ext}`];
    if (m) return m.default;
  }
  throw new Error(`No existe la imagen src/img/${nombre}`);
}
