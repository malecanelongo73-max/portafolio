import { gsap } from 'gsap';

/** Dos filas que corren en sentidos opuestos. Se arrastran con el dedo o el ratón y no estorban al bajar. */
export function galeria({ quieto, enPausa, velocidad }: { quieto: boolean; enPausa: () => boolean; velocidad: () => number }) {
  if (quieto) return;
  for (const fila of document.querySelectorAll<HTMLElement>('[data-fila]')) {
    const pista = fila.querySelector<HTMLElement>('.pista')!, lista = pista.querySelector('ul')!;
    const sentido = Number(fila.dataset.fila);
    let x = 0, ancho = 1, inercia = 0, agarrado = false, encima = false, ultimo = 0, movido = 0, visible = false, enfoque = false;
    const medir = () => { ancho = lista.getBoundingClientRect().width || 1; };
    medir();
    new ResizeObserver(medir).observe(lista);
    if (sentido > 0) x = -ancho * 0.5;
    new IntersectionObserver(([e]) => (visible = !!e?.isIntersecting), { rootMargin: '200px' }).observe(fila);

    fila.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') encima = true; });
    fila.addEventListener('pointerleave', () => (encima = false));
    fila.addEventListener('pointerdown', (e) => { if (e.button) return; agarrado = true; ultimo = e.clientX; movido = 0; inercia = 0; });
    addEventListener('pointermove', (e) => {
      if (!agarrado) return;
      const d = e.clientX - ultimo; ultimo = e.clientX; x += d; movido += Math.abs(d); inercia = d;
      if (movido > 8 && !fila.hasPointerCapture(e.pointerId)) try { fila.setPointerCapture(e.pointerId); } catch {}
    });
    const soltar = () => (agarrado = false);
    addEventListener('pointerup', soltar);
    addEventListener('pointercancel', soltar);
    // Si se arrastró, no abre el proyecto
    fila.addEventListener('click', (e) => { if (movido > 8) { e.preventDefault(); e.stopPropagation(); } movido = 0; }, true);

    // Con teclado, la imagen enfocada se acomoda a la vista
    fila.addEventListener('focusin', (e) => {
      const t = (e.target as Element).closest('li') as HTMLElement | null;
      if (!t || !(e.target as Element).matches(':focus-visible')) return;
      enfoque = true; fila.scrollLeft = 0;
      gsap.to({ v: x }, { v: Math.min(0, innerWidth / 2 - t.offsetLeft - t.offsetWidth / 2), duration: 0.5, ease: 'power2.out', onUpdate() { x = (this.targets()[0] as { v: number }).v; } });
    });
    fila.addEventListener('focusout', () => (enfoque = false));

    gsap.ticker.add((_t, dt) => {
      if (!visible) return;
      if (!agarrado) {
        x += inercia; inercia *= 0.92;
        if (!enPausa() && !enfoque) x += sentido * ((encima ? 0.012 : 0.042) * dt + Math.min(26, Math.abs(velocidad())) * 0.22);
      }
      if (!enfoque) x = gsap.utils.wrap(-ancho, 0, x);
      pista.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    });
  }
}
