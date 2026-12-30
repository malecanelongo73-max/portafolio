/**
 * Lo que ofrezco. No son proyectos hechos: si ya hay un trabajo que se pueda ver,
 * se pone en "ejemplo" y aparece el enlace. Si no, se deja sin ejemplo.
 */
export interface Servicio {
  nombre: string;
  texto: string;
  ejemplo?: { proyecto: string; nombre: string };
}

export const servicios: Servicio[] = [
  { nombre: 'Páginas web', texto: 'Diseño, rediseño y arreglos, para celular y computadora.', ejemplo: { proyecto: 'recorridos-en-bici', nombre: 'Rueda la Sierra' } },
  { nombre: 'Menús y catálogos digitales', texto: 'Tus productos y precios en el celular de tus clientes.', ejemplo: { proyecto: 'hilo-terco', nombre: 'Hilo Terco' } },
  { nombre: 'Diseño gráfico', texto: 'Logotipos, carteles, trípticos y etiquetas.', ejemplo: { proyecto: 'piknik', nombre: 'PikniK' } },
  { nombre: 'Publicidad para redes', texto: 'Publicaciones, historias y anuncios con la imagen de tu negocio.' },
  { nombre: 'Reels y videos', texto: 'Edición, cortes, textos y subtítulos.' },
  { nombre: 'Presentaciones', texto: 'Láminas claras para vender una idea o un proyecto.', ejemplo: { proyecto: 'piknik', nombre: 'PikniK' } },
  { nombre: 'Excel y datos', texto: 'Tablas, gráficas y reportes que se entienden.' },
  { nombre: 'Automatización e IA', texto: 'Tareas repetidas que dejan de quitarte tiempo.' },
];

export const beneficios = [
  'Diseño moderno y personalizado',
  'Adaptación completa a celulares',
  'Integración con WhatsApp',
  'Integración con Google Maps',
  'Menús y catálogos digitales',
  'Optimización de velocidad',
  'Sistemas de contacto y reservas',
  'Atención personalizada',
];

export const pasos = [
  { titulo: 'Reviso tu página', texto: 'La abro en celular y en computadora y te digo qué está fallando, sin palabras técnicas.' },
  { titulo: 'Te enseño una muestra', texto: 'Ves cómo podría quedar antes de decidir.' },
  { titulo: 'Acordamos alcance, precio y fecha', texto: 'Por escrito, con lo que incluye y lo que no.' },
  { titulo: 'La entrego funcionando', texto: 'El dominio y las cuentas quedan a tu nombre.' },
];
