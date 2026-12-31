import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { portada } from './portada';
import { carrete } from './carrete';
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

portada({ quieto, raton });
carrete({ quieto, raton });
visor(fijar);
contacto(fijar);
proyecto();

/* Comparador antes y después */
for (const c of todos('[data-comparador]')) {
  const r = c.querySelector<HTMLInputElement>('input')!, marco = c.querySelector<HTMLElement>('.celular')!;
  const pon = (v: number) => { r.value = String(v); c.style.setProperty('--c', `${r.value}%`); };
  let muestra: gsap.core.Tween | undefined, usado = false, toma: { id: number; x: number; movio: boolean } | null = null;
  const usa = () => { usado = true; muestra?.kill(); };
  const sigue = (e: PointerEvent) => { const m = marco.firstElementChild!.getBoundingClientRect(); usa(); pon(((e.clientX - m.left) / m.width) * 100); };

  r.addEventListener('input', () => { usa(); pon(+r.value); });
  marco.addEventListener('pointerdown', (e) => {
    if (e.button || !e.isPrimary) return;
    toma = { id: e.pointerId, x: e.clientX, movio: false };
  });
  marco.addEventListener('pointermove', (e) => {
    if (toma?.id !== e.pointerId) return;
    if (!toma.movio) {
      if (Math.abs(e.clientX - toma.x) < 4) return;
      toma.movio = true;
      marco.setPointerCapture(e.pointerId);
    }
    sigue(e);
  });
  /* Un toque sin arrastrar también lleva la línea a ese punto */
  marco.addEventListener('pointerup', (e) => { if (toma?.id === e.pointerId) { sigue(e); toma = null; } });
  marco.addEventListener('pointercancel', () => { toma = null; });

  if (!quieto) ScrollTrigger.create({ trigger: c, start: 'top 60%', once: true, onEnter: () => {
    if (usado) return;
    const o = { v: 92 };
    muestra = gsap.to(o, { v: 48, duration: 1.5, ease: 'power3.inOut', onUpdate: () => pon(o.v) });
  } });
}

if (!quieto) {
  /* La frase aparece palabra por palabra al bajar */
  const dicho = document.querySelector('[data-dicho]');
  if (dicho) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: dicho, start: 'top 82%', end: 'bottom 66%', scrub: 0.4 } });
    tl.from(todos('.palabra', dicho), { opacity: 0.13, stagger: 0.12, duration: 0.2, ease: 'none' });
  }
  /* Cada proyecto se asoma una sola vez */
  for (const m of todos('.montaje [data-equipo]')) gsap.from(m, { y: 46, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: m, start: 'top 96%', once: true } });
}

/* Botones que siguen un poco al ratón */
if (raton && !quieto) for (const b of todos('[data-iman]')) {
  const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
  b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.22); y((e.clientY - r.top - r.height / 2) * 0.3); });
  b.addEventListener('pointerleave', () => { x(0); y(0); });
}

document.fonts?.ready.then(() => ScrollTrigger.refresh());
