import { gsap } from 'gsap';

/** El carrete de la portada: gira solo, se arrastra con el dedo o el ratón y dice qué proyecto va al frente. */
export function carrete({ quieto, raton }: { quieto: boolean; raton: boolean }) {
  const s = document.querySelector<HTMLElement>('[data-carrete]'), aro = s?.querySelector<HTMLElement>('[data-aro]');
  if (!s || !aro) return;
  const caras = [...aro.children] as HTMLElement[], paso = 360 / caras.length;
  const rotulo = document.querySelector('[data-rotulo]'), nombre = rotulo?.querySelector('b'), que = rotulo?.querySelector('span');
  const pausa = document.querySelector<HTMLButtonElement>('[data-pausa]');
  /** Grados por segundo cuando gira solo. */
  const RITMO = 11;
  let a = 0, v = 0, sentido = -1, frente = 0, detenido = quieto, encima = false, visible = true;
  let meta: number | null = null, toma: { id: number; x: number; a: number; movio: boolean } | null = null, acabaDeMover = false;

  const pinta = () => {
    aro.style.transform = `rotateY(${a.toFixed(3)}deg)`;
    const f = ((Math.round(-a / paso) % caras.length) + caras.length) % caras.length;
    if (f === frente) return;
    frente = f;
    if (nombre) nombre.textContent = caras[f]!.dataset.nombre!;
    if (que) que.textContent = caras[f]!.dataset.que!;
  };

  gsap.ticker.add((_, ms) => {
    if (!visible || toma?.movio) return;
    const t = Math.min(ms, 50) / 1000;
    if (meta !== null) {
      if (Math.abs(meta - a) < 0.02) return;
      a += (meta - a) * (1 - Math.exp(-7 * t));
      v = 0;
    } else {
      const ritmo = detenido || encima || toma ? 0 : RITMO * sentido;
      v = ritmo + (v - ritmo) * Math.exp(-t / 0.8);
      if (Math.abs(v) < 0.02) return;
      a += v * t;
    }
    pinta();
  });
  new IntersectionObserver(([e]) => { visible = e!.isIntersecting; }).observe(s);

  /* Entra con una vuelta rápida, como un carrete que se suelta */
  if (!quieto) {
    const espera = document.documentElement.classList.contains('con-intro') ? 1.4 : 0;
    v = -470;
    if (espera) { visible = false; setTimeout(() => { visible = true; }, espera * 1000); }
  }

  /* Arrastre. En vertical manda el desplazamiento normal de la página (touch-action: pan-y) */
  let ultimaX = 0, ultimoT = 0, impulso = 0;
  const grados = (px: number) => (px / (aro.offsetWidth * 2.05)) * (180 / Math.PI);
  s.addEventListener('pointerdown', (e) => {
    if (e.button || !e.isPrimary) return;
    toma = { id: e.pointerId, x: e.clientX, a, movio: false };
    ultimaX = e.clientX; ultimoT = e.timeStamp; impulso = 0; acabaDeMover = false;
  });
  s.addEventListener('pointermove', (e) => {
    if (!toma || e.pointerId !== toma.id) return;
    const dx = e.clientX - toma.x;
    if (!toma.movio) {
      if (Math.abs(dx) < 7) return;
      toma.movio = true; toma.x = e.clientX; toma.a = a; meta = null;
      s.setPointerCapture(e.pointerId);
      s.classList.add('toma');
      return;
    }
    a = toma.a + grados(dx);
    const dt = e.timeStamp - ultimoT;
    if (dt > 0) { impulso = impulso * 0.6 + (grados(e.clientX - ultimaX) / dt) * 1000 * 0.4; ultimaX = e.clientX; ultimoT = e.timeStamp; }
    pinta();
  });
  const suelta = (e: PointerEvent) => {
    if (!toma || e.pointerId !== toma.id) return;
    if (toma.movio) {
      v = e.timeStamp - ultimoT > 90 ? 0 : gsap.utils.clamp(-520, 520, impulso);
      if (Math.abs(v) > 20) sentido = Math.sign(v);
      acabaDeMover = true;
      setTimeout(() => { acabaDeMover = false; }, 60);
    }
    toma = null;
    s.classList.remove('toma');
  };
  s.addEventListener('pointerup', suelta);
  s.addEventListener('pointercancel', suelta);
  s.addEventListener('dragstart', (e) => e.preventDefault());
  s.addEventListener('click', (e) => { if (acabaDeMover) { e.preventDefault(); e.stopPropagation(); } }, true);

  /* Con ratón se detiene sobre un cartel, para poder elegirlo */
  if (raton) {
    s.addEventListener('pointerover', (e) => { encima = Boolean((e.target as Element).closest('a')); });
    s.addEventListener('pointerleave', () => { encima = false; });
  }
  /* Con teclado, el cartel enfocado pasa al frente */
  s.addEventListener('focusin', (e) => {
    const i = caras.indexOf((e.target as Element).closest('li') as HTMLElement);
    if (i < 0 || !(e.target as Element).matches(':focus-visible')) return;
    const destino = -i * paso;
    meta = destino + Math.round((a - destino) / 360) * 360;
  });
  s.addEventListener('focusout', () => { meta = null; });

  pausa?.addEventListener('click', () => {
    detenido = !detenido;
    pausa.setAttribute('aria-pressed', String(detenido));
    pausa.setAttribute('aria-label', detenido ? 'Seguir girando' : 'Detener el giro');
  });
}
