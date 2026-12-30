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
| Colores y letras | `fuente/src/styles/global.css` |

## Agregar un proyecto

1. Crea una carpeta en `fuente/src/img/`, por ejemplo `fuente/src/img/cafeteria/`, y pon ahí las imágenes en JPG, PNG o WebP. El sitio las reduce solo.
2. Abre `fuente/src/data/proyectos.ts`, copia un bloque de `proyectos` y cambia sus textos. Las imágenes se escriben sin extensión: `cafeteria/pc-portada`.

La portada pide una captura de computadora (`pc`, 1800 × 1125) y una de celular (`cel`, 780 × 1688). Si es una app, usa `app` con una sola captura de celular, y pon en la misma carpeta una imagen `compartir` de 1200 × 630 para la vista previa de WhatsApp. Si son piezas impresas, usa `piezas` con una o dos imágenes. Todas salen en el mismo marco, así que no hace falta preparar fondos ni maquetas.

Los proyectos aparecen en el orden del archivo, y el primero sale más grande. La página del proyecto, el botón de siguiente, el mapa del sitio y la vista previa de WhatsApp se crean solos. Si falta una imagen, la compilación se detiene y dice cuál.

Conviene no pasar de siete. Para meter uno nuevo, saca otro.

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
- Una propuesta sin contratar se marca como "Propuesta conceptual" y va sin nombre, logotipo, fotos ni precios del negocio.
