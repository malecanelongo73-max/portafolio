import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Imágenes en espiral alrededor del texto. Al bajar, el texto cambia por la frase. */
export function portada({ quieto, enPausa }: { quieto: boolean; enPausa: () => boolean }) {
  const s = document.querySelector<HTMLElement>('.portada');
  if (!s || quieto) return;
  gsap.registerPlugin(ScrollTrigger);
  const escena = s.querySelector<HTMLElement>('.escena')!;
  const cartas = [...s.querySelectorAll<HTMLElement>('.carta')].map((el) => ({ el, sombra: el.querySelector('i')! }));
  const n = cartas.length, mensaje = s.querySelector<HTMLElement>('.mensaje')!;
  document.documentElement.classList.add('helice-lista');

  let W = 0, H = 0, tope = 0, cw = 0, chica = false, giro = 0.35, avance = 0, bajar = 0, dentro = true, mx = 0, my = 0, sx = 0, sy = 0;
  const medir = () => { W = escena.clientWidth; H = escena.clientHeight; chica = W <= 760; cw = cartas[0]!.el.offsetHeight; tope = mensaje.offsetTop; };
  medir();
  document.fonts?.ready.then(medir);
  addEventListener('resize', medir);
  escena.addEventListener('pointermove', (e) => { mx = e.clientX / W - 0.5; my = e.clientY / H - 0.5; });

  const pinta = () => {
    const R = chica ? W * 0.62 : Math.min(W * 0.43, 980), paso = chica ? H * 0.54 : H * 1.7;
    const cy = chica ? -H * 0.3 * (1 - avance) : 0;
    for (let i = 0; i < n; i++) {
      const c = cartas[i]!;
      const a = (i / n) * Math.PI * 2 * (chica ? 1 : 2) + giro + avance * 2.4;
      const v = (((i / n + bajar + avance * 0.35) % 1) + 1) % 1;
      const x = Math.sin(a) * R, z = Math.cos(a) * (chica ? 210 : 420) - (chica ? 260 : 300);
      const y = (v - 0.5) * paso + cy;
      c.el.style.transform = `translate3d(${(x + sx * (z + 500) * 0.05).toFixed(1)}px,${(y + sy * (z + 500) * 0.05).toFixed(1)}px,${z.toFixed(1)}px) rotateY(${((a * 180) / Math.PI * 0.16 % 24 - 12).toFixed(1)}deg) rotateZ(${((i % 3) * 5 - 5).toFixed(0)}deg)`;
      // Detrás del texto se apagan; a los lados se ven completas
      const lado = Math.min(1, Math.abs(x) / (W * (chica ? 0.3 : 0.38)));
      const borde = Math.min(1, Math.min(v, 1 - v) * 7);
      const abajo = chica ? Math.max(0, Math.min(1, (H / 2 + y + cw * 0.42 - tope) / (cw * 0.4))) * Math.max(0, 1 - avance * 3) : 0;
      const luz = chica ? 0.9 * (1 - avance * 0.55) : (0.05 + 0.95 * lado ** 3) * (H < 520 && avance < 0.3 ? 0.25 : 1);
      c.sombra.style.opacity = (1 - luz * (1 - abajo * 0.93)).toFixed(3);
      c.el.style.opacity = borde.toFixed(3);
      c.el.style.zIndex = String(Math.round(z + 900));
    }
  };
  pinta();
  gsap.ticker.add((_t, dt) => {
    if (!dentro) return;
    if (!enPausa()) { giro += dt * 0.00011; bajar += dt * 0.000012; }
    sx += (mx - sx) * 0.05; sy += (my - sy) * 0.05;
    pinta();
  });
  ScrollTrigger.create({ trigger: s, start: 'top bottom', end: 'bottom top', onToggle: (t) => (dentro = t.isActive) });

  const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.5, onUpdate: (t) => (avance = t.progress) } });
  tl.to(s.querySelector('.mensaje'), { yPercent: -28, autoAlpha: 0, duration: 0.28, ease: 'power1.in' }, 0.03)
    .set(s.querySelector('.frase'), { autoAlpha: 1 }, 0.3)
    .from(s.querySelectorAll('.frase .palabra'), { opacity: 0, yPercent: 60, stagger: 0.045, duration: 0.09, ease: 'power2.out' }, 0.31)
    .to({}, { duration: 0.36 });
}
