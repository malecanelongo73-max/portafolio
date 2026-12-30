import type { APIRoute } from 'astro';
import { proyectos } from '../data/proyectos';
import { ruta } from '../data/sitio';

export const GET: APIRoute = ({ site }) => {
  const rutas = ['/', ...proyectos.map((p) => `/proyectos/${p.slug}/`)];
  const urls = rutas.map((r) => `<url><loc>${new URL(ruta(r), site).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
