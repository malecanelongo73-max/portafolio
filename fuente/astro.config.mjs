import { defineConfig } from 'astro/config';

// El mismo sitio sale en dos direcciones y ninguna debe cambiar:
//   https://malecanelongo73-max.github.io/portafolio/  (la que ya se mandó a negocios)
//   https://maldinovaa.github.io/                      (la de la marca, con SITIO=marca)
const marca = process.env.SITIO === 'marca';

export default defineConfig({
  site: marca ? 'https://maldinovaa.github.io' : 'https://malecanelongo73-max.github.io',
  base: marca ? '/' : '/portafolio',
  outDir: marca ? './dist-marca' : './dist',
  trailingSlash: 'always',
  build: { assets: 'recursos', format: 'directory' },
  devToolbar: { enabled: false },
  server: { port: 4390 },
});
