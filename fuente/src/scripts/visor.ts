/** Galería ampliada: cualquier botón con data-grupo la abre con las imágenes de su grupo. */
export function visor(fijar: (si: boolean) => void) {
  const d = document.getElementById('visor') as HTMLDialogElement | null;
  if (!d) return;
  const foto = d.querySelector<HTMLImageElement>('[data-foto]')!, pie = d.querySelector('[data-pie]')!, cuenta = d.querySelector('[data-cuenta]')!, ir = d.querySelector<HTMLAnchorElement>('[data-ir]')!;
  let lista: { src: string; pie: string }[] = [], i = 0;

  const grande = (img: HTMLImageElement) => img.srcset.split(',').map((s) => s.trim().split(' ')).sort((a, b) => parseInt(b[1] ?? '0') - parseInt(a[1] ?? '0'))[0]?.[0] || img.src;
  const pinta = () => {
    const f = lista[i]!;
    foto.src = f.src; foto.alt = f.pie; pie.textContent = f.pie;
    cuenta.textContent = lista.length > 1 ? `${i + 1} de ${lista.length}` : '';
    const s = lista[(i + 1) % lista.length]; if (s) new Image().src = s.src;
  };
  const mueve = (n: number) => { i = (i + n + lista.length) % lista.length; pinta(); };

  document.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-grupo]');
    if (!b) return;
    const botones = [...document.querySelectorAll<HTMLElement>(`[data-grupo="${b.dataset.grupo}"]`)];
    const piezas = botones.flatMap((x) => [...x.querySelectorAll<HTMLElement>('[data-pie]')]);
    lista = piezas.map((p) => ({ src: grande(p.querySelector('img')!), pie: p.dataset.pie! }));
    i = Math.max(0, piezas.indexOf(b.querySelector<HTMLElement>('[data-pie]')!));
    ir.hidden = !b.dataset.enlace;
    if (b.dataset.enlace) ir.href = `${d.dataset.base}${b.dataset.enlace}/`;
    for (const m of d.querySelectorAll<HTMLElement>('[data-mueve]')) m.hidden = lista.length < 2;
    pinta(); d.showModal(); fijar(true);
  });
  for (const m of d.querySelectorAll<HTMLElement>('[data-mueve]')) m.addEventListener('click', () => mueve(Number(m.dataset.mueve)));
  d.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') mueve(1); if (e.key === 'ArrowLeft') mueve(-1); });
  d.querySelector('[data-cerrar]')!.addEventListener('click', () => d.close());
  d.addEventListener('close', () => { fijar(false); foto.removeAttribute('src'); });
  let x0 = 0;
  const marco = d.querySelector('.marco')!;
  marco.addEventListener('touchstart', (e) => { x0 = (e as TouchEvent).touches.length === 1 ? (e as TouchEvent).touches[0]!.clientX : NaN; }, { passive: true });
  marco.addEventListener('touchend', (e) => { const dx = (e as TouchEvent).changedTouches[0]!.clientX - x0; if (Math.abs(dx) > 45) mueve(dx < 0 ? 1 : -1); }, { passive: true });
}
