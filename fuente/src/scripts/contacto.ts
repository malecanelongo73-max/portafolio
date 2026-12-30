/** Abre la pantalla de contacto como un círculo que crece desde el botón y arma el mensaje de WhatsApp. */
export function contacto(fijar: (si: boolean) => void) {
  const d = document.getElementById('pantalla-contacto') as HTMLDialogElement | null, f = document.getElementById('form-contacto') as HTMLFormElement | null;
  if (!d || !f) return;
  document.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-contacto]');
    if (!b || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const r = b.getBoundingClientRect();
    d.style.setProperty('--x', `${r.left + r.width / 2}px`);
    d.style.setProperty('--y', `${r.top + r.height / 2}px`);
    d.showModal(); d.scrollTop = 0; fijar(true);
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('lleno')));
  });
  const cerrar = () => { d.classList.remove('lleno'); setTimeout(() => d.close(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 620); };
  d.querySelector('[data-cerrar]')!.addEventListener('click', cerrar);
  d.addEventListener('cancel', (e) => { e.preventDefault(); cerrar(); });
  d.addEventListener('close', () => { d.classList.remove('lleno'); fijar(false); });
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (n: string) => String(new FormData(f).get(n) ?? '').trim();
    const quien = [v('nombre') && `Soy ${v('nombre')}`, v('negocio') && `mi negocio es ${v('negocio')}`].filter(Boolean).join(' y ');
    const frase = quien ? `${quien[0]!.toUpperCase()}${quien.slice(1)}. ` : '';
    const texto = `Hola, Malek. ${frase}Busco: ${v('tema').toLowerCase()}.${v('pagina') ? ` Mi página actual: ${v('pagina')}` : ''}`;
    open(`https://wa.me/${f.dataset.tel}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });
}
