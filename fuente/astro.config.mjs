import { defineConfig } from 'astro/config';

// La dirección pública no cambia: https://malecanelongo73-max.github.io/portafolio/
export default defineConfig({
  site: 'https://malecanelongo73-max.github.io',
  base: '/portafolio',
  trailingSlash: 'always',
  build: { assets: 'recursos', format: 'directory' },
  devToolbar: { enabled: false },
  server: { port: 4390 },
});
