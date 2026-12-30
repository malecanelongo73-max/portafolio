/**
 * ARCHIVO CENTRAL DE PROYECTOS
 * ----------------------------
 * Para agregar uno: copia un bloque, cambia los textos y pon sus imágenes en
 * src/img/<carpeta>/. Su página, su lugar en el inicio, el botón de "siguiente"
 * y la vista previa de WhatsApp se crean solos. Los pasos están en el README.
 *
 * Reglas: no inventar clientes ni resultados. Una propuesta sin contratar se marca
 * como "Propuesta conceptual" y va sin nombre, logotipo ni fotos del negocio.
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
  categoria: string;
  /** Qué es: propuesta conceptual, marca propia, proyecto escolar… Se muestra siempre. */
  tipo: string;
  anio: number;
  resumen: string;
  objetivo: string;
  /** Problema común → cómo lo resuelve la página. */
  soluciones?: [string, string][];
  proceso: [string, string][];
  hechoCon: string[];
  /** Todos salen en el mismo marco: computadora y celular, una app (un celular) o hasta dos piezas impresas. */
  portada: { alt: string } & (Vista | { app: string } | { piezas: string[] });
  bloques: Bloque[];
  /** Solo si se puede visitar. */
  enlace?: { texto: string; url: string };
  aviso?: string;
}

const avisoConcepto = 'Es una propuesta mía, hecha para enseñar cómo trabajo. No es un encargo ni la página oficial de ningún negocio. Los datos que se ven son de ejemplo.';

export const proyectos: Proyecto[] = [
  {
    slug: 'hotel-de-playa',
    nombre: 'Hotel de playa',
    categoria: 'Página web para hotel',
    tipo: 'Propuesta conceptual',
    anio: 2026,
    resumen: 'Dices cuántos van y la lista deja solo los cuartos donde caben.',
    objetivo: 'Quitarle al huésped la duda de qué cuarto le queda, y llevarlo a WhatsApp con su mensaje ya escrito.',
    soluciones: [
      ['Hay que preguntar para saber si caben', 'Se elige el número de personas y la lista se ajusta al momento.'],
      ['El mensaje llega incompleto', 'La página arma el texto con el cuarto y las fechas.'],
      ['Solo está en español', 'Un botón cambia toda la página a inglés.'],
    ],
    proceso: [
      ['Un cartel de playa', 'La portada se lee como cartel impreso: una palabra enorme, el sol y dos olas.'],
      ['Camastros que cuentan', 'Cada persona que agregas pone otro camastro en la arena.'],
      ['Tres colores planos', 'Amarillo, rosa y morado oscuro. Se reconoce desde lejos y el texto no pierde contraste.'],
    ],
    hechoCon: ['HTML', 'CSS', 'JavaScript', 'SVG'],
    portada: { pc: 'playa/pc-portada', cel: 'playa/cel-portada', alt: 'Portada del hotel de playa, con la palabra MAR sobre el sol y las olas, en computadora y celular' },
    aviso: avisoConcepto,
    bloques: [
      { tipo: 'pantallas', titulo: '¿Cuántos vienen?', texto: 'Cambia el grupo y mira cómo se acorta la lista de cuartos.', estados: [
        { nombre: '2 personas', pc: 'playa/pc-dos', cel: 'playa/cel-dos' },
        { nombre: '6 personas', pc: 'playa/pc-seis', cel: 'playa/cel-seis' },
      ] },
    ],
  },
  {
    slug: 'hotel-con-patio',
    nombre: 'Hotel con patio',
    categoria: 'Página web para hotel',
    tipo: 'Propuesta conceptual',
    anio: 2026,
    resumen: 'La luz de la portada cambia con la hora del día y el cuarto se elige en el plano de la casa.',
    objetivo: 'Que el huésped conozca el lugar, escoja su cuarto y pregunte por WhatsApp sin salir de la página.',
    soluciones: [
      ['La letra sale diminuta en celular', 'Todo se lee sin acercar la pantalla, y los botones se alcanzan con el pulgar.'],
      ['Los cuartos solo vienen en una lista', 'Se tocan en el plano y dicen si el baño es privado o compartido.'],
      ['El contacto está escondido', 'El botón para preguntar aparece en la primera pantalla.'],
    ],
    proceso: [
      ['El patio al frente', 'Lo que se recuerda de una casa así es su patio, así que la portada es el patio y no una foto con texto encima.'],
      ['Dibujo en vectores', 'Arcos, puerta y planta están dibujados en la misma página. Pesa poco y se ve nítido en cualquier tamaño.'],
      ['La hora real', 'Al abrir, la portada toma la hora de Oaxaca. El control deja ver las demás.'],
    ],
    hechoCon: ['HTML', 'CSS', 'JavaScript', 'SVG'],
    portada: { pc: 'patio/pc-dia', cel: 'patio/cel-noche', alt: 'Página del hotel con patio: de día en la computadora y de noche en el celular' },
    aviso: avisoConcepto,
    bloques: [
      { tipo: 'pantallas', titulo: 'Mueve la hora', texto: 'La portada cambia de luz, y el cuarto se elige en el plano.', estados: [
        { nombre: 'Tarde', pc: 'patio/pc-tarde', cel: 'patio/cel-tarde' },
        { nombre: 'Noche', pc: 'patio/pc-noche', cel: 'patio/cel-noche' },
        { nombre: 'Plano de la casa', pc: 'patio/pc-casa', cel: 'patio/cel-casa' },
      ] },
    ],
  },
  {
    slug: 'recorridos-en-bici',
    nombre: 'Recorridos en bici',
    categoria: 'Página web para tours',
    tipo: 'Propuesta conceptual',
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
    portada: { pc: 'sierra/pc-portada', cel: 'sierra/cel-portada', alt: 'Portada de recorridos en bici, con una ruta naranja sobre curvas de nivel, en computadora y celular' },
    aviso: avisoConcepto,
    bloques: [
      { tipo: 'pantallas', titulo: 'Cambia de ruta', texto: 'El mapa, los datos y el perfil del terreno cambian juntos.', estados: [
        { nombre: 'Ruta del valle', pc: 'sierra/pc-ruta1', cel: 'sierra/cel-ruta1' },
        { nombre: 'Ruta de montaña', pc: 'sierra/pc-ruta2', cel: 'sierra/cel-ruta2' },
      ] },
    ],
  },
  {
    slug: 'hilo-terco',
    nombre: 'Hilo Terco',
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
    slug: 'piknik',
    nombre: 'PikniK',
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
    slug: 'retoka',
    nombre: 'Retoka',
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
];

export const proyecto = (slug: string): Proyecto => {
  const p = proyectos.find((x) => x.slug === slug);
  if (!p) throw new Error(`No existe el proyecto "${slug}" en proyectos.ts`);
  return p;
};
