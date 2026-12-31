/**
 * ARCHIVO CENTRAL DE PROYECTOS
 * ----------------------------
 * Para agregar uno: copia un bloque, cambia los textos y pon sus imágenes en
 * src/img/<carpeta>/, más dos carteles en src/img/carrete/. Su página, su lugar en el inicio, el botón de "siguiente"
 * y la vista previa de WhatsApp se crean solos. Los pasos están en el README.
 *
 * Reglas: no inventar clientes ni resultados. Una propuesta sin contratar se marca
 * como "Página de ejemplo" y va sin nombre, logotipo ni fotos del negocio.
 */

/** Fotografía de una página: computadora y celular, sin fondo. */
export interface Vista { pc: string; cel: string }

export type Bloque =
  /** Dos o tres piezas, completas, cada una en su marco. */
  | { tipo: 'columnas'; imgs: { img: string; alt: string }[] }
  /** Botones que cambian la pantalla de computadora y la de celular. */
  | { tipo: 'pantallas'; titulo: string; texto: string; estados: ({ nombre: string } & Vista)[] }
  /** Una muestra corta de piezas. */
  | { tipo: 'muestra'; titulo: string; texto: string; piezas: { img: string; nombre: string }[] };

export interface Proyecto {
  slug: string;
  nombre: string;
  /** Color de su bloque en el inicio y de la entrada de su página. */
  color: 'rosa' | 'choco' | 'borgona' | 'arena' | 'vino';
  categoria: string;
  /** Qué es: página de ejemplo, marca propia, proyecto escolar… Se muestra siempre. */
  tipo: string;
  anio: number;
  resumen: string;
  objetivo: string;
  /** Problema común → cómo lo resuelve la página. */
  soluciones?: [string, string][];
  proceso: [string, string][];
  hechoCon: string[];
  /** Todos se acomodan igual: computadora y celular, una app (un celular) o hasta dos piezas impresas. */
  portada: { alt: string } & (Vista | { app: string } | { piezas: string[] });
  bloques: Bloque[];
  /** Solo si se puede visitar. */
  enlace?: { texto: string; url: string };
  aviso?: string;
}

const avisoConcepto = 'Es un ejemplo mío, hecho para enseñar cómo trabajo. No es un encargo ni la página oficial de ningún negocio. Los datos que se ven son de ejemplo.';

export const proyectos: Proyecto[] = [
  {
    slug: 'hilo-terco',
    nombre: 'Hilo Terco',
    color: 'rosa',
    categoria: 'Tienda en línea y marca',
    tipo: 'Marca propia',
    anio: 2026,
    resumen: 'Una marca de playeras donde todo se porta bien, menos una línea. Hice el nombre, el dibujo, los 25 diseños y la tienda.',
    objetivo: 'Crear una marca completa, del logotipo a la caja de pago, con una idea que se reconozca en cada pieza.',
    proceso: [
      ['Una sola regla', 'Lo que obedece va en azul. Lo terco va en un hilo rojo que se sale del dibujo y siempre regresa.'],
      ['Un husky de franjas', 'La cara de la marca tiene un ojo azul que obedece, uno rojo que no, y el hilo como boca.'],
      ['Una tienda que se toca', 'En la portada se jala el hilo de la playera. Las demás cuelgan de un tendedero que se arrastra.'],
    ],
    hechoCon: ['Shopify', 'Liquid', 'HTML', 'CSS', 'JavaScript', 'SVG'],
    portada: { pc: 'hilo-terco/pc-inicio', cel: 'hilo-terco/cel-inicio', alt: 'Inicio de la tienda de Hilo Terco en computadora y celular' },
    aviso: 'La tienda todavía no abre al público. Las playeras que se ven son simulaciones.',
    bloques: [
      { tipo: 'pantallas', titulo: 'La tienda por dentro', texto: 'Cada pantalla repite la idea del hilo de otra manera.', estados: [
        { nombre: 'Producto', pc: 'hilo-terco/pc-producto', cel: 'hilo-terco/cel-producto' },
        { nombre: 'La marca', pc: 'hilo-terco/pc-nosotros', cel: 'hilo-terco/cel-nosotros' },
      ] },
      { tipo: 'muestra', titulo: 'Tres de los 25 diseños', texto: 'Dibujados a dos tintas, casi todos con un hilo que se sale del dibujo.', piezas: [
        { nombre: 'Un martes normal', img: 'hilo-terco/disenos/01' },
        { nombre: 'Carril 4', img: 'hilo-terco/disenos/12' },
        { nombre: 'Nadie se dio cuenta', img: 'hilo-terco/disenos/10' },
      ] },
    ],
  },
  {
    slug: 'retoka',
    nombre: 'Retoka',
    color: 'choco',
    categoria: 'App de edición de fotos',
    tipo: 'App propia, en desarrollo',
    anio: 2026,
    resumen: 'Retoca, quita el fondo, desenfoca caras y arma collages desde el teléfono.',
    objetivo: 'Juntar en una sola app los arreglos de foto que más se usan, sin mandar las fotos a otro lado.',
    proceso: [
      ['Cuatro acciones al frente', 'Retoque de rostro, quitar fondo, desenfocar caras y crear collage están a un toque de abrir la app.'],
      ['Fondo negro, un solo acento', 'El color lo pone la foto. El verde lima solo marca lo que se puede tocar.'],
      ['Las fotos se quedan contigo', 'Los proyectos se guardan en el teléfono y se pueden seguir editando después.'],
    ],
    hechoCon: ['React', 'TypeScript', 'Vite', 'MediaPipe', 'Swift'],
    portada: { app: 'retoka/pantalla', alt: 'Pantalla de inicio de Retoka en un celular' },
    bloques: [],
  },
  {
    slug: 'ingles-en-iphone',
    nombre: 'Inglés en iPhone',
    color: 'borgona',
    categoria: 'App de estudio',
    tipo: 'App propia',
    anio: 2026,
    resumen: 'Reparte el estudio por día y guarda el avance.',
    objetivo: 'Abrir la app y saber qué toca hoy, sin buscar en qué página se quedó uno.',
    proceso: [
      ['Una pantalla para hoy', 'Lo primero que aparece es la lección del día, cuánto dura y el botón para empezar.'],
      ['El trabajo en partes chicas', 'Palabras, gramática y lectura van separadas, cada una con su tiempo.'],
      ['Tranquila a propósito', 'Azules claros, letra grande y una mascota. Nada parpadea.'],
    ],
    hechoCon: ['HTML', 'CSS', 'JavaScript'],
    portada: { app: 'ingles/pantalla', alt: 'Pantalla del día de la app de inglés en un celular' },
    aviso: 'Se muestra solo la interfaz, con textos de ejemplo.',
    bloques: [],
  },
  {
    slug: 'piknik',
    nombre: 'PikniK',
    color: 'arena',
    categoria: 'Identidad y piezas impresas',
    tipo: 'Proyecto universitario en equipo',
    anio: 2026,
    resumen: 'Logotipo, cartel, tríptico y presentación para una idea de renta de picnics.',
    objetivo: 'Que alguien entienda en un cartel qué se renta, qué trae el set y cómo se vería su picnic.',
    proceso: [
      ['Un logotipo que ya es la canasta', 'La canasta, su asa y una hoja forman una sola figura.'],
      ['El mantel como sistema', 'La cuadrícula roja aparece en el cartel, el tríptico y las láminas. Con eso basta para que se vean de la misma familia.'],
      ['La foto como prueba', 'El set montado va pegado con cinta, como foto instantánea.'],
    ],
    hechoCon: ['Logotipo', 'Cartel', 'Tríptico', 'Presentación'],
    portada: { piezas: ['piknik/cartel', 'piknik/triptico'], alt: 'Cartel y portada del tríptico de PikniK' },
    bloques: [
      { tipo: 'columnas', imgs: [
        { img: 'piknik/logo', alt: 'Logotipo de PikniK' },
        { img: 'piknik/set', alt: 'Lámina de la presentación con el set armado' },
      ] },
    ],
  },
  {
    slug: 'recorridos-en-bici',
    nombre: 'Rueda la Sierra',
    color: 'vino',
    categoria: 'Página web para tours',
    tipo: 'Página de ejemplo',
    anio: 2026,
    resumen: 'Eliges una ruta y recorres su perfil con el dedo antes de apartar lugar.',
    objetivo: 'Que alguien que no conoce la zona sepa qué ruta puede hacer y la consulte por WhatsApp.',
    soluciones: [
      ['No se sabe qué tan difícil es', 'Cada ruta dice distancia, nivel y cómo sube y baja el terreno.'],
      ['Reservar falla o no se encuentra', 'Fecha, personas y nivel van juntos, con un solo botón.'],
      ['Los títulos se enciman en celular', 'El acomodo se hizo primero para pantalla chica.'],
    ],
    proceso: [
      ['El mapa manda', 'Las curvas de nivel son el fondo de toda la página, y la ruta naranja guía la vista hasta la llegada.'],
      ['Letra de señal de camino', 'Títulos altos y apretados, que se leen de un vistazo.'],
      ['Un perfil que se arrastra', 'Al mover el dedo, el punto avanza en el mapa y marca si vas de subida o de bajada.'],
    ],
    hechoCon: ['HTML', 'CSS', 'JavaScript', 'SVG'],
    portada: { pc: 'sierra/pc-portada', cel: 'sierra/cel-portada', alt: 'Portada de Rueda la Sierra, con una ruta naranja sobre curvas de nivel, en computadora y celular' },
    aviso: avisoConcepto,
    bloques: [
      { tipo: 'pantallas', titulo: 'Cambia de ruta', texto: 'El mapa, los datos y el perfil del terreno cambian juntos.', estados: [
        { nombre: 'Ruta del valle', pc: 'sierra/pc-ruta1', cel: 'sierra/cel-ruta1' },
        { nombre: 'Ruta de montaña', pc: 'sierra/pc-ruta2', cel: 'sierra/cel-ruta2' },
      ] },
    ],
  },
];

export const proyecto = (slug: string): Proyecto => {
  const p = proyectos.find((x) => x.slug === slug);
  if (!p) throw new Error(`No existe el proyecto "${slug}" en proyectos.ts`);
  return p;
};
