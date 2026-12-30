/** Datos de contacto y textos que se repiten en todo el sitio. */
export const sitio = {
  marca: 'MALDINOVAA',
  persona: 'Malek Mendoza',
  oficio: 'Diseño y desarrollo web para negocios.',
  bajada:
    'Desde Oaxaca, creo páginas web modernas, rápidas y fáciles de utilizar que ayudan a los negocios a recibir más consultas, reservas y oportunidades de venta.',
  telefono: '529512918699',
  telefonoVisible: '951 291 8699',
  correo: 'malekmendoza729@gmail.com',
  horario: ['Lunes a viernes de 9:00 a 18:00', 'Sábados de 10:00 a 14:00'],
};

/** Mensajes que aparecen ya escritos en WhatsApp. */
export const mensajes = {
  general: 'Hola, Malek. Vi tu portafolio y quiero preguntarte por la página de mi negocio.',
  propuesta:
    'Hola, Malek. Recibí tu propuesta por correo y me interesa conocer más sobre el rediseño de mi página web. ¿Podrías mostrarme la propuesta que preparaste para mi negocio?',
};

export const whatsapp = (texto: string = mensajes.general) =>
  `https://wa.me/${sitio.telefono}?text=${encodeURIComponent(texto)}`;

/** Une una ruta interna con la carpeta donde vive el sitio (/portafolio/). */
export const ruta = (r = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${r.replace(/^\//, '')}`;
