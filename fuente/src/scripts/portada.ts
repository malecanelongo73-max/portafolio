import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Separa un título en letras sin perder el espacio entre cada par (al separarlas, el navegador lo olvida). */
function letras(e: HTMLElement) {
  const texto = e.textContent!.trim(), nodo = e.firstChild!, em = parseFloat(getComputedStyle(e).fontSize), r = document.createRange();
  const x = [...texto].map((_, i) => { r.setStart(nodo, i); r.setEnd(nodo, i + 1); return r.getBoundingClientRect(); });
  e.setAttribute('aria-label', texto);
  e.textContent = '';
  const todas: HTMLElement[] = [];
  let i = 0;
  for (const p of texto.split(' ')) {
    const palabra = document.createElement('span');
    palabra.className = 'p';
    palabra.setAttribute('aria-hidden', 'true');
    let previa: DOMRect | undefined;
    for (const c of p) {
      const l = document.createElement('span'), q = x[i++]!;
      l.className = 'l';
      l.textContent = c;
      palabra.append(l);
      l.dataset.x = previa ? String((q.left - previa.left) / em) : '';
      previa = q;
      todas.push(l);
    }
    e.append(palabra, ' ');
    i++;
  }
  // Ancho real de cada letra suelta contra el que tenía junta
  const anchos = todas.map((l) => l.getBoundingClientRect().width / em);
  todas.forEach((l, k) => { if (l.dataset.x) l.style.marginLeft = `${(Number(l.dataset.x) - anchos[k - 1]!).toFixed(4)}em`; delete l.dataset.x; });
  return todas;
}

/** El título se estira al pasar el ratón. La flor de "Sobre mí" gira al bajar. */
export function portada({ quieto, raton }: { quieto: boolean; raton: boolean }) {
  const s = document.querySelector<HTMLElement>('.portada');
  if (!s || quieto) return;
  gsap.registerPlugin(ScrollTrigger);
  const h1 = s.querySelector<HTMLElement>('[data-letras]')!, gira = document.querySelector('[data-gira]');
  const espera = document.documentElement.classList.contains('con-intro') ? 1.45 : 0.05;
  if (gira) gsap.fromTo(gira, { rotate: -50 }, { rotate: 60, ease: 'none', scrollTrigger: { trigger: gira, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });

  document.fonts.load('40px Maldinovaa').then(() => {
    const ls = letras(h1);
    gsap.from(ls, { scaleY: 0.25, duration: 1, ease: 'elastic.out(1,.62)', stagger: { each: 0.018, from: 'center' }, delay: Math.max(0, espera - performance.now() / 1000 + 0.1) });
    if (!raton) return;
    const alto = ls.map((l) => gsap.quickTo(l, 'scaleY', { duration: 0.45, ease: 'power3' }));
    s.addEventListener('pointermove', (e) => ls.forEach((l, k) => {
      const q = l.getBoundingClientRect(), dx = (e.clientX - q.left - q.width / 2) / (q.width * 1.7), otra = e.clientY < q.top || e.clientY > q.bottom;
      alto[k]!(1 + (otra ? 0 : 0.3 * Math.exp(-dx * dx)));
    }));
  });
}
