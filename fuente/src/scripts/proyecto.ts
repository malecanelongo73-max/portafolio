/** Botones que cambian pantallas y páginas que se juegan dentro del proyecto. */
export function proyecto() {
  const marcar = (botones: HTMLElement[], cual: number) => botones.forEach((b, i) => b.setAttribute('aria-pressed', String(i === cual)));

  for (const s of document.querySelectorAll<HTMLElement>('[data-pantallas]')) {
    const botones = [...s.querySelectorAll<HTMLElement>('[data-estado]')];
    botones.forEach((b, i) => b.addEventListener('click', () => {
      marcar(botones, i);
      for (const g of s.querySelectorAll('.capas')) [...g.children].forEach((x, k) => x.classList.toggle('viva', k === i));
    }));
  }

  const j = document.querySelector<HTMLElement>('[data-jugar]');
  if (!j) return;
  const botones = [...j.querySelectorAll<HTMLElement>('[data-pagina]')], fotos = [...j.querySelector('.capas')!.children], celular = j.querySelector('.celular')!, iniciar = j.querySelector<HTMLElement>('[data-iniciar]')!, completa = j.querySelector<HTMLAnchorElement>('[data-completa]')!;
  let actual = 0;
  const elegir = (i: number) => {
    actual = i;
    celular.querySelector('iframe')?.remove();
    iniciar.hidden = false; iniciar.style.display = '';
    marcar(botones, i);
    fotos.forEach((f, k) => f.classList.toggle('viva', k === i));
    completa.href = botones[i]!.dataset.pagina!;
  };
  botones.forEach((b, i) => b.addEventListener('click', () => elegir(i)));
  iniciar.addEventListener('click', () => {
    const m = document.createElement('iframe');
    m.src = botones[actual]!.dataset.pagina!; m.title = botones[actual]!.dataset.nombre!; m.allow = 'autoplay';
    celular.append(m); iniciar.style.display = 'none'; m.focus();
  });
  const pedida = botones.findIndex((b) => b.closest('li')!.id === location.hash.slice(1));
  if (pedida > -1) elegir(pedida);
}
