import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { portada } from './portada';
import { galeria } from './galeria';
import { visor } from './visor';
import { contacto } from './contacto';
import { proyecto } from './proyecto';

gsap.registerPlugin(ScrollTrigger);

const h = document.documentElement;
const todos = <T extends Element = HTMLElement>(s: string, en: ParentNode = document) => [...en.querySelectorAll<T>(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const raton = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Desplazamiento suave solo con ratón: en el celular se queda el del teléfono */
let lenis: Lenis | undefined;
if (!quieto && raton) {
  lenis = new Lenis({ lerp: 0.12, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const fijar = (si: boolean) => { h.classList.toggle('fijo', si); si ? lenis?.stop() : lenis?.start(); };

/* Menú */
const barra = document.getElementById('barra'), abrir = barra?.querySelector<HTMLButtonElement>('.abrir');
const menu = (si: boolean) => { barra?.classList.toggle('abierto', si); abrir?.setAttribute('aria-expanded', String(si)); if (abrir) abrir.textContent = si ? 'Cerrar' : 'Menú'; };
abrir?.addEventListener('click', () => menu(!barra!.classList.contains('abierto')));
barra?.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) menu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && barra?.classList.contains('abierto')) { menu(false); abrir?.focus(); } });
document.addEventListener('pointerdown', (e) => { if (barra && !barra.contains(e.target as Node)) menu(false); });

/* Botón para detener lo que se mueve solo */
let pausado = false;
const pausas = todos<HTMLButtonElement>('[data-pausa]');
for (const b of pausas) b.addEventListener('click', () => {
  pausado = !pausado;
  h.classList.toggle('quieto', pausado);
  for (const x of pausas) { x.setAttribute('aria-pressed', String(pausado)); x.querySelector('span')!.textContent = pausado ? 'Reanudar movimiento' : 'Pausar movimiento'; }
});
const enPausa = () => pausado;

portada({ quieto, enPausa });
galeria({ quieto, enPausa, velocidad: () => lenis?.velocity ?? 0 });
visor(fijar);
contacto(fijar);
proyecto();

/* Comparador antes y después */
for (const c of todos('[data-comparador]')) {
  const r = c.querySelector<HTMLInputElement>('input')!;
  const pinta = () => c.style.setProperty('--c', `${r.value}%`);
  r.addEventListener('input', pinta);
  if (!quieto) ScrollTrigger.create({ trigger: c, start: 'top 60%', once: true, onEnter: () => {
    const o = { v: 92 };
    const t = gsap.to(o, { v: 48, duration: 1.5, ease: 'power3.inOut', onUpdate: () => { r.value = String(o.v); pinta(); } });
    r.addEventListener('pointerdown', () => t.kill(), { once: true });
  } });
}

if (!quieto) {
  /* La frase de presentación se escribe al bajar */
  const dicho = document.querySelector('[data-dicho]');
  if (dicho) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: dicho, start: 'top 78%', end: 'bottom 62%', scrub: 0.4 } });
    tl.from(todos('.palabra', dicho), { opacity: 0.13, stagger: 0.12, duration: 0.2, ease: 'none' });
    for (const t of todos('.tira', dicho)) gsap.from(t, { scale: 0, rotate: -40, duration: 0.7, ease: 'back.out(1.8)', scrollTrigger: { trigger: t, start: 'top 82%' } });
  }
  /* El personaje entra caminando */
  const figura = document.querySelector('[data-figura] svg');
  if (figura) gsap.from(figura, { xPercent: -45, rotate: -14, ease: 'none', scrollTrigger: { trigger: figura, start: 'top 95%', end: 'top 35%', scrub: 0.6 } });
  /* Las barajas se acomodan al llegar */
  const barajas = document.querySelector('#redes ul');
  if (barajas) gsap.from(todos('.pila', barajas), { y: 130, rotate: (i: number) => (i % 2 ? 12 : -12), duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: barajas, start: 'top 88%' } });
  /* La portada de cada proyecto se asoma */
  const pp = document.querySelector('.portada-p img');
  if (pp) gsap.fromTo(pp, { scale: 1.09 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: pp, start: 'top bottom', end: 'bottom 70%', scrub: true } });
}

/* Botones que siguen un poco al ratón */
if (raton && !quieto) for (const b of todos('[data-iman]')) {
  const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
  b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.22); y((e.clientY - r.top - r.height / 2) * 0.3); });
  b.addEventListener('pointerleave', () => { x(0); y(0); });
}

document.fonts?.ready.then(() => ScrollTrigger.refresh());
