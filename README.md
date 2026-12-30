# MALDINOVAA

Portafolio de Malek Mendoza: diseño y desarrollo web para negocios, desde Oaxaca.

**Sitio:** https://malecanelongo73-max.github.io/portafolio/

## Cómo está organizado

- `fuente/` tiene el sitio que se edita (Astro, TypeScript, GSAP y Lenis).
- Lo demás en la raíz es el resultado ya compilado, que es lo que publica GitHub Pages. No se edita a mano.

| Para cambiar | Archivo |
|---|---|
| Proyectos, galería y barajas | `fuente/src/data/proyectos.ts` |
| Servicios, beneficios y forma de trabajo | `fuente/src/data/servicios.ts` |
| Teléfono, correo, horario y mensajes de WhatsApp | `fuente/src/data/sitio.ts` |
| Colores y letras | `fuente/src/styles/global.css` |

## Agregar un proyecto

1. Crea una carpeta en `fuente/src/img/`, por ejemplo `fuente/src/img/cafeteria/`, y pon ahí las imágenes en JPG, PNG o WebP. El sitio las reduce solo.
2. Abre `fuente/src/data/proyectos.ts`, copia un bloque de `proyectos` y cambia sus textos. Las imágenes se escriben sin extensión: `cafeteria/portada`.
3. Para que salga en las filas del inicio, agrega una línea en `galeria`:

   ```ts
   { va: 'cafeteria', img: 'cafeteria/portada' },
   ```

La página del proyecto, el botón de siguiente, el mapa del sitio y la vista previa de WhatsApp se crean solos. Si falta una imagen, la compilación se detiene y dice cuál.

Las capturas de celular se nombran `cel-…` para que salgan dentro de un teléfono.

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
