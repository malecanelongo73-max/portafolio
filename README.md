# MALDINOVAA

Portafolio de Malek Mendoza: diseño y desarrollo web para negocios, desde Oaxaca.

**Sitio:** https://malecanelongo73-max.github.io/portafolio/

## Cómo está organizado

- `fuente/` tiene el sitio que se edita (Astro, TypeScript, GSAP y Lenis).
- Lo demás en la raíz es el resultado ya compilado, que es lo que publica GitHub Pages. No se edita a mano.

| Para cambiar | Archivo |
|---|---|
| Proyectos | `fuente/src/data/proyectos.ts` |
| Servicios, beneficios y forma de trabajo | `fuente/src/data/servicios.ts` |
| Teléfono, correo, horario y mensajes de WhatsApp | `fuente/src/data/sitio.ts` |
| Colores | `fuente/src/styles/global.css` |
| Carrete de la portada | `fuente/src/components/Carrete.astro` y `fuente/herramientas/carteles.mjs` |
| Letra de los títulos | `fuente/herramientas/letra.mjs` |

## Agregar un proyecto

1. Crea una carpeta en `fuente/src/img/`, por ejemplo `fuente/src/img/cafeteria/`, y pon ahí las imágenes en JPG, PNG o WebP. El sitio las reduce solo.
2. Abre `fuente/src/data/proyectos.ts`, copia un bloque de `proyectos` y cambia sus textos. Las imágenes se escriben sin extensión: `cafeteria/pc-portada`.
3. Para el carrete de la portada hacen falta dos carteles verticales de 720 × 960: `fuente/src/img/carrete/<slug>-1.webp` y `<slug>-2.webp`. Se pueden sacar de las mismas capturas: agrega dos renglones en `herramientas/carteles.mjs` y corre `node herramientas/carteles.mjs` desde `fuente/`. El orden en que giran está en `fuente/src/components/Carrete.astro`.

La portada pide una captura de computadora (`pc`, 1800 × 1125) y una de celular (`cel`, 780 × 1688). Si es una app, usa `app` con una sola captura de celular, y pon en la misma carpeta una imagen `compartir` de 1200 × 630 para la vista previa de WhatsApp. Si son piezas impresas, usa `piezas` con una o dos imágenes. Todas se acomodan igual, así que no hace falta preparar fondos ni maquetas. El color del bloque se elige en `color`: rosa, choco, borgona, arena o vino.

Los proyectos aparecen en el orden del archivo, y el primero sale más grande. La página del proyecto, el botón de siguiente, el mapa del sitio y la vista previa de WhatsApp se crean solos. Si falta una imagen, la compilación se detiene y dice cuál.

Conviene no pasar de cinco o seis. Para meter uno nuevo, saca otro.

## La letra

Los títulos usan una letra propia, dibujada a partir del logotipo. Solo tiene mayúsculas, acentos, números y signos básicos. Para cambiar una letra, edita `herramientas/letra.mjs` y corre `node herramientas/letra.mjs` desde `fuente/`.

## Ver y publicar

Hace falta Node 22 o más nuevo. Desde `fuente/`:

```powershell
npm install
npm run dev
```

`npm run dev` abre el sitio en `http://localhost:4390/portafolio/`. Para publicar:

```powershell
npm run publicar
git add -A ..
git commit -m "Actualiza el portafolio"
git push
```

GitHub tarda uno o dos minutos en mostrar el cambio. La dirección no cambia mientras el repositorio se siga llamando `portafolio`.

## Reglas de contenido

- No se inventan clientes, testimonios ni resultados.
- Un ejemplo sin contratar se marca como "Página de ejemplo" y va sin nombre, logotipo, fotos ni precios del negocio.
