import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Celulares que pasan despacio a los lados del texto. Al bajar, el texto cambia por la frase. */
export function portada({ quieto, enPausa }: { quieto: boolean; enPausa: () => boolean }) {
  const s = document.querySelector<HTMLElement>('.portada');
  if (!s) return;
  if (quieto) {
    // Sin movimiento solo hace falta saber dónde empieza el texto
    const tope = () => s.querySelector<HTMLElement>('.escena')!.style.setProperty('--tope', `${s.querySelector<HTMLElement>('.mensaje')!.offsetTop}px`);
    tope();
    document.fonts?.ready.then(tope);
    addEventListener('resize', tope);
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  const escena = s.querySelector<HTMLElement>('.escena')!;
  const cartas = [...s.querySelectorAll<HTMLElement>('.carta')];
  const n = cartas.length, mensaje = s.querySelector<HTMLElement>('.mensaje')!;
  document.documentElement.classList.add('helice-lista');

  let W = 0, H = 0, w = 0, chica = false, lado = 0, paso = 0, avance = 0, dentro = true, mx = 0, sx = 0;
  const medir = () => {
    W = escena.clientWidth; H = escena.clientHeight; chica = W <= 760; w = cartas[0]!.offsetWidth;
    // Medio ancho del texto más ancho: los celulares nunca pasan de ahí, aunque se salgan de la pantalla
    const r = document.createRange();
    let texto = 0;
    for (const e of mensaje.children) {
      r.selectNodeContents(e);
      for (const q of r.getClientRects()) texto = Math.max(texto, Math.abs(q.left - W / 2), Math.abs(q.right - W / 2));
    }
    lado = Math.max(Math.min(W * 0.405, W / 2 - w * 0.62), texto + w * 0.68 + 16);
    // En celular la fila termina donde empieza el texto
    escena.style.setProperty('--tope', `${mensaje.offsetTop}px`);
  };
  medir();
  document.fonts?.ready.then(medir);
  addEventListener('resize', medir);
  escena.addEventListener('pointermove', (e) => { mx = e.clientX / W - 0.5; });

  const vuelta = (v: number) => ((v % 1) + 1) % 1;
  const pinta = () => {
    cartas.forEach((c, i) => {
      if (chica) {
        // Una sola fila arriba del texto, que corre despacio de lado
        const x = (vuelta(i / n + paso + avance * 0.25) - 0.5) * n * w * 1.16;
        c.style.transform = `translate3d(${x.toFixed(1)}px,${(84 + w * 1.08 - H / 2).toFixed(1)}px,0)`;
        return;
      }
      // Dos columnas, una sube y la otra baja; el centro queda libre para el texto
      const der = i % 2, sentido = der ? 1 : -1, enFila = n / 2;
      const v = vuelta(Math.floor(i / 2) / enFila + der * 0.18 + 0.1 + sentido * (paso + avance * 0.3));
      const x = sentido * lado + sx * Math.min(26, W * 0.012), y = (v - 0.5) * enFila * w * 2.65;
      c.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${sentido * (3 + (i % 3))}deg)`;
    });
  };
  pinta();
  gsap.ticker.add((_t, dt) => {
    if (!dentro) return;
    if (!enPausa()) paso += dt * (chica ? 0.000022 : 0.000012);
    sx += (mx - sx) * 0.05;
    pinta();
  });
  ScrollTrigger.create({ trigger: s, start: 'top bottom', end: 'bottom top', onToggle: (t) => (dentro = t.isActive) });

  const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.5, onUpdate: (t) => (avance = t.progress) } });
  tl.to(s.querySelector('.mensaje'), { yPercent: -28, autoAlpha: 0, duration: 0.28, ease: 'power1.in' }, 0.03)
    .set(s.querySelector('.frase'), { autoAlpha: 1 }, 0.3)
    .from(s.querySelectorAll('.frase .palabra'), { opacity: 0, yPercent: 60, stagger: 0.045, duration: 0.09, ease: 'power2.out' }, 0.31)
    .to({}, { duration: 0.36 });
}
