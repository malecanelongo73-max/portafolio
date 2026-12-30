/**
 * ARCHIVO CENTRAL DE PROYECTOS
 * ----------------------------
 * Para agregar uno: copia un bloque, cambia los textos y pon sus imágenes en
 * src/img/<carpeta>/. Su página, su lugar en la galería, el botón de "siguiente"
 * y la vista previa de WhatsApp se crean solos. Los pasos están en el README.
 *
 * Reglas: no inventar clientes ni resultados. Una propuesta sin contratar se marca
 * como "Propuesta conceptual" y va sin nombre, logotipo ni fotos del negocio.
 */

export type Bloque =
  /** Una imagen de lado a lado. */
  | { tipo: 'panorama'; img: string; alt: string }
  /** Dos o tres imágenes en columnas. Las que se llaman cel-… salen dentro de un celular; con "fondo" se ven completas sobre ese color. */
  | { tipo: 'columnas'; imgs: { img: string; alt: string; fondo?: string }[]; pie?: string }
  /** Botones que cambian la pantalla de computadora y la de celular. */
  | { tipo: 'pantallas'; titulo: string; texto: string; estados: { nombre: string; pc: string; cel: string }[] }
  /** Páginas que funcionan dentro del proyecto (carpeta public/). */
  | { tipo: 'jugar'; titulo: string; texto: string; paginas: { id: string; nombre: string; archivo: string; img: string; texto: string }[] }
  /** Comparador de celular: la misma página sin adaptar y adaptada. */
  | { tipo: 'comparar'; titulo: string; texto: string; antes: string; despues: string }
  /** Cuadrícula con muchas piezas. */
  | { tipo: 'muro'; titulo: string; texto: string; piezas: { img: string; nombre: string }[] };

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
  /** Imagen principal. "alto" la pone a un lado del texto. */
  portada: { img: string; alt: string; formato: 'ancho' | 'alto' };
  color: string;
  bloques: Bloque[];
  /** Solo si se puede visitar. */
  enlace?: { texto: string; url: string };
  aviso?: string;
}

const disenos = ['Un martes normal', 'Siesta por partes', 'Cómo sentarse', 'Funciona. No tocar.', 'Cuenta del lunes', 'Disfraz', 'Manada', 'Lado B', 'Se fue la hebra', 'Nadie se dio cuenta', 'Deportes de diario', 'Carril 4', 'Serie de una', 'En reposo', 'Levantamiento de lunes', 'Alto rendimiento', 'El que sí volvió', 'Sigue viva', 'Glorieta', '7:00. Otra vez.', 'Esto es un husky', 'Visitantes: 0', 'Tercer lugar', 'Cinco kilómetros', 'Nado libre'];

const avisoConcepto = 'Es una propuesta mía, hecha para enseñar cómo trabajo. No es un encargo ni la página oficial de ningún negocio. Los datos que se ven son de ejemplo.';

export const proyectos: Proyecto[] = [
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
    portada: { img: 'patio/montaje-patio-a', alt: 'Página del hotel con patio en una computadora de día y en un celular de noche', formato: 'ancho' },
    color: '#c85837',
    aviso: avisoConcepto,
    bloques: [
      { tipo: 'pantallas', titulo: 'Mueve la hora', texto: 'La misma portada, en cuatro momentos del día.', estados: [
        { nombre: 'Mañana', pc: 'patio/pc-manana', cel: 'patio/cel-manana' },
        { nombre: 'Mediodía', pc: 'patio/pc-dia', cel: 'patio/cel-dia' },
        { nombre: 'Tarde', pc: 'patio/pc-tarde', cel: 'patio/cel-tarde' },
        { nombre: 'Noche', pc: 'patio/pc-noche', cel: 'patio/cel-noche' },
      ] },
      { tipo: 'comparar', titulo: 'Sin adaptar y adaptada', texto: 'La misma página en el mismo celular. Arrastra la línea para ver qué cambia cuando se diseña para pantallas chicas.', antes: 'patio/cel-sin-adaptar', despues: 'patio/cel-dia' },
      { tipo: 'columnas', imgs: [
        { img: 'patio/montaje-patio-b', alt: 'La portada de día y de noche en dos celulares' },
        { img: 'patio/cel-casa', alt: 'Plano de la casa con los cuartos numerados, en celular' },
      ] },
      { tipo: 'panorama', img: 'patio/pc-casa', alt: 'Plano de la casa en computadora, con fechas y botón para preguntar por WhatsApp' },
    ],
  },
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
    portada: { img: 'playa/montaje-playa-a', alt: 'Página del hotel de playa en computadora y celular sobre un fondo amarillo con olas', formato: 'ancho' },
    color: '#ffc21a',
    aviso: avisoConcepto,
    bloques: [
      { tipo: 'pantallas', titulo: '¿Cuántos vienen?', texto: 'Cambia el grupo y mira cómo se acorta la lista de cuartos.', estados: [
        { nombre: '2 personas', pc: 'playa/pc-dos', cel: 'playa/cel-dos' },
        { nombre: '4 personas', pc: 'playa/pc-cuatro', cel: 'playa/cel-cuatro' },
        { nombre: '6 personas', pc: 'playa/pc-seis', cel: 'playa/cel-seis' },
      ] },
      { tipo: 'panorama', img: 'playa/pc-portada', alt: 'Portada del hotel de playa con la palabra MAR sobre el sol y las olas' },
      { tipo: 'columnas', imgs: [
        { img: 'playa/montaje-playa-b', alt: 'Portada y lista de cuartos en dos celulares' },
        { img: 'playa/cel-portada', alt: 'Portada del hotel de playa en celular' },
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
    portada: { img: 'sierra/montaje-sierra-a', alt: 'Dos pantallas con la portada y el mapa de rutas sobre curvas de nivel', formato: 'ancho' },
    color: '#1d4a3b',
    aviso: avisoConcepto,
    bloques: [
      { tipo: 'pantallas', titulo: 'Cambia de ruta', texto: 'El mapa, los datos y el perfil del terreno cambian juntos.', estados: [
        { nombre: 'Ruta del valle', pc: 'sierra/pc-ruta1', cel: 'sierra/cel-ruta1' },
        { nombre: 'Ruta de montaña', pc: 'sierra/pc-ruta2', cel: 'sierra/cel-ruta2' },
      ] },
      { tipo: 'panorama', img: 'sierra/pc-portada', alt: 'Portada de recorridos en bici con una ruta naranja sobre curvas de nivel' },
      { tipo: 'columnas', imgs: [
        { img: 'sierra/montaje-sierra-b', alt: 'Portada y rutas en dos celulares sobre fondo naranja' },
        { img: 'sierra/cel-portada', alt: 'Portada de recorridos en bici en celular' },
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
    portada: { img: 'hilo-terco/montaje-hilo-a', alt: 'Tienda de Hilo Terco en computadora y celular sobre fondo rojo con un hilo crema', formato: 'ancho' },
    color: '#e03c26',
    aviso: 'La tienda todavía no abre al público. Las playeras que se ven son simulaciones.',
    bloques: [
      { tipo: 'pantallas', titulo: 'La tienda por dentro', texto: 'Cada pantalla repite la idea del hilo de otra manera.', estados: [
        { nombre: 'Inicio', pc: 'hilo-terco/pc-inicio', cel: 'hilo-terco/cel-inicio' },
        { nombre: 'Producto', pc: 'hilo-terco/pc-producto', cel: 'hilo-terco/cel-producto' },
        { nombre: 'Tendedero', pc: 'hilo-terco/pc-todas', cel: 'hilo-terco/cel-todas' },
        { nombre: 'La marca', pc: 'hilo-terco/pc-nosotros', cel: 'hilo-terco/cel-nosotros' },
      ] },
      { tipo: 'columnas', imgs: [
        { img: 'hilo-terco/montaje-hilo-b', alt: 'Etiqueta colgante y tarjeta de agradecimiento con el husky de Hilo Terco' },
        { img: 'hilo-terco/montaje-tienda-b', alt: 'Portada y tendedero de la tienda en dos celulares' },
      ] },
      { tipo: 'panorama', img: 'hilo-terco/montaje-hilo-c', alt: 'Muro inclinado con diseños de playera de Hilo Terco' },
      { tipo: 'columnas', imgs: [
        { img: 'hilo-terco/cerca-martes', alt: 'Detalle del diseño Un martes normal: una gráfica cuya línea se escapa' },
        { img: 'hilo-terco/cerca-nadie', alt: 'Detalle del diseño Nadie se dio cuenta: un patrón de círculos con una pieza roja unida' },
        { img: 'hilo-terco/cerca-husky', alt: 'Detalle del husky de franjas con el hilo rojo en la boca' },
      ] },
      { tipo: 'muro', titulo: 'Los 25 diseños', texto: 'A dos tintas, casi todos con un hilo que se sale del dibujo.', piezas: disenos.map((nombre, i) => ({ nombre, img: `hilo-terco/disenos/${String(i + 1).padStart(2, '0')}` })) },
    ],
  },
  {
    slug: 'navidad-para-jugar',
    nombre: 'Navidad para jugar',
    categoria: 'Páginas interactivas',
    tipo: 'Proyecto propio',
    anio: 2026,
    resumen: 'Cuatro páginas navideñas que se juegan. Cada una tiene su historia, sus colores y su música.',
    objetivo: 'Hacer un regalo que se abre en el celular y termina con un mensaje escrito para esa persona.',
    proceso: [
      ['Una acción por página', 'Perforar un boleto, agitar una esfera, bajar la garra o decorar una galleta. Se entiende sin instrucciones.'],
      ['Un mundo para cada una', 'No comparten plantilla: cambian la letra, la paleta, la música y la forma de llegar al mensaje.'],
      ['Hechas para el celular', 'Se abren con un enlace, sin instalar nada.'],
    ],
    hechoCon: ['HTML', 'CSS', 'JavaScript', 'SVG'],
    portada: { img: 'navidad/montaje-navidad-a', alt: 'Cuatro celulares con las páginas del tren, la esfera, la máquina de premios y la galleta', formato: 'ancho' },
    color: '#782F40',
    aviso: 'Los nombres y mensajes que aparecen son de ejemplo.',
    bloques: [
      { tipo: 'jugar', titulo: 'Juégalas aquí', texto: 'Funcionan de verdad. Escoge una.', paginas: [
        { id: 'tren', nombre: 'Tren de Nochebuena', archivo: 'navidad/tren.html', img: 'navidad/tren-cel-1b', texto: 'Toca el boleto para perforarlo y sube los regalos al tren.' },
        { id: 'esfera', nombre: 'Esfera de nieve', archivo: 'navidad/esfera.html', img: 'navidad/esfera-cel-1b', texto: 'Agítala tres veces y prende las luces del pueblo.' },
        { id: 'maquina', nombre: 'Máquina de premios', archivo: 'navidad/maquina.html', img: 'navidad/maquina-cel-1', texto: 'Baja la garra y saca tu premio.' },
        { id: 'galleta', nombre: 'Galleta de jengibre', archivo: 'navidad/galleta.html', img: 'navidad/galleta-cel-1b', texto: 'Ponle ojos, moño y glaseado hasta que baile.' },
      ] },
      { tipo: 'columnas', imgs: [
        { img: 'navidad/montaje-tren-a', alt: 'Tren de Nochebuena en dos celulares' },
        { img: 'navidad/montaje-esfera-a', alt: 'Esfera de nieve en dos celulares' },
      ] },
      { tipo: 'columnas', imgs: [
        { img: 'navidad/montaje-maquina-a', alt: 'Máquina de premios en dos celulares' },
        { img: 'navidad/montaje-galleta-a', alt: 'Galleta de jengibre en dos celulares' },
      ] },
      { tipo: 'columnas', pie: 'El final de cada página: el mensaje escrito para quien la recibe.', imgs: [
        { img: 'navidad/tren-cel-3', alt: 'Telegrama con un mensaje de ejemplo' },
        { img: 'navidad/esfera-cel-3', alt: 'Postal con un mensaje de ejemplo' },
        { img: 'navidad/galleta-cel-3', alt: 'Receta con un mensaje de ejemplo' },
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
    portada: { img: 'piknik/montaje-piknik-a', alt: 'Cartel, tríptico y lámina de PikniK sobre un mantel de cuadros rojos', formato: 'ancho' },
    color: '#c9633a',
    bloques: [
      { tipo: 'columnas', imgs: [
        { img: 'piknik/logo', alt: 'Logotipo de PikniK', fondo: '#f4efe4' },
        { img: 'piknik/cartel', alt: 'Cartel de PikniK: renta de sets temáticos para picnic', fondo: '#f0b9b6' },
        { img: 'piknik/triptico', alt: 'Portada del tríptico de PikniK', fondo: '#5b8f68' },
      ] },
      { tipo: 'panorama', img: 'piknik/set', alt: 'Lámina de la presentación con el set armado' },
      { tipo: 'panorama', img: 'piknik/planes', alt: 'Lámina de la presentación con los dos planes' },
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
    portada: { img: 'retoka/montaje-retoka-a', alt: 'Pantalla de inicio de Retoka en un celular sobre fondo verde lima', formato: 'alto' },
    color: '#c8f135',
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
    portada: { img: 'ingles/montaje-ingles-a', alt: 'Pantalla del día de la app de inglés en un celular sobre fondo azul', formato: 'alto' },
    color: '#2f69b1',
    aviso: 'Se muestra solo la interfaz, con textos de ejemplo.',
    bloques: [],
  },
];

/** Imágenes de la galería de inicio. "va" es el proyecto que abre; "ancla" salta a una parte de su página. */
export interface Ficha { va: string; img: string; nombre?: string; detalle?: string; ancla?: string }

export const galeria: [Ficha[], Ficha[]] = [
  [
    { va: 'hotel-con-patio', img: 'patio/montaje-patio-a' },
    { va: 'recorridos-en-bici', img: 'sierra/montaje-sierra-b' },
    { va: 'hilo-terco', img: 'hilo-terco/montaje-hilo-a' },
    { va: 'navidad-para-jugar', img: 'navidad/montaje-tren-a', nombre: 'Tren de Nochebuena', ancla: 'tren' },
    { va: 'hotel-de-playa', img: 'playa/montaje-playa-a' },
    { va: 'retoka', img: 'retoka/montaje-retoka-a' },
    { va: 'hilo-terco', img: 'hilo-terco/montaje-hilo-b', detalle: 'Etiquetas y tarjetas' },
    { va: 'navidad-para-jugar', img: 'navidad/montaje-galleta-a', nombre: 'Galleta de jengibre', ancla: 'galleta' },
  ],
  [
    { va: 'recorridos-en-bici', img: 'sierra/montaje-sierra-a' },
    { va: 'hotel-de-playa', img: 'playa/montaje-playa-b' },
    { va: 'piknik', img: 'piknik/montaje-piknik-a' },
    { va: 'navidad-para-jugar', img: 'navidad/montaje-maquina-a', nombre: 'Máquina de premios', ancla: 'maquina' },
    { va: 'hilo-terco', img: 'hilo-terco/montaje-hilo-c', detalle: '25 diseños de playera' },
    { va: 'hotel-con-patio', img: 'patio/montaje-patio-b' },
    { va: 'ingles-en-iphone', img: 'ingles/montaje-ingles-a' },
    { va: 'navidad-para-jugar', img: 'navidad/montaje-esfera-a', nombre: 'Esfera de nieve', ancla: 'esfera' },
  ],
];

/** Barajas de la sección "Redes y papel". */
export const barajas = [
  { nombre: 'Playeras de Hilo Terco', va: 'hilo-terco', cartas: [['hilo-terco/disenos/01', 'Un martes normal'], ['hilo-terco/disenos/21', 'Esto es un husky'], ['hilo-terco/disenos/12', 'Carril 4'], ['hilo-terco/disenos/02', 'Siesta por partes'], ['hilo-terco/disenos/15', 'Levantamiento de lunes']] },
  { nombre: 'Marca Hilo Terco', va: 'hilo-terco', cartas: [['hilo-terco/marca-perfil', 'Foto de perfil'], ['hilo-terco/cerca-disfraz', 'Detalle de Disfraz'], ['hilo-terco/marca-etiqueta', 'Etiqueta colgante'], ['hilo-terco/marca-tarjeta', 'Tarjeta que va en el paquete'], ['hilo-terco/cerca-funciona', 'Detalle de Funciona. No tocar.']] },
  { nombre: 'PikniK', va: 'piknik', cartas: [['piknik/logo', 'Logotipo'], ['piknik/cartel', 'Cartel'], ['piknik/triptico', 'Tríptico'], ['piknik/planes', 'Lámina con los planes'], ['piknik/set', 'Lámina del prototipo']] },
  { nombre: 'Postales de Navidad', va: 'navidad-para-jugar', cartas: [['navidad/esfera-cel-2b', 'Esfera de nieve'], ['navidad/maquina-cel-2', 'Máquina de premios'], ['navidad/tren-cel-4', 'Tren de Nochebuena'], ['navidad/galleta-cel-2', 'Galleta de jengibre'], ['navidad/tren-cel-2', 'Regalos en paracaídas']] },
] as const;

export const proyecto = (slug: string): Proyecto => {
  const p = proyectos.find((x) => x.slug === slug);
  if (!p) throw new Error(`No existe el proyecto "${slug}" en proyectos.ts`);
  return p;
};
