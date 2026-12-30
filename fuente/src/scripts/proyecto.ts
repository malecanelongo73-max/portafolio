/** Botones que cambian las pantallas de un proyecto. */
export function proyecto() {
  const marcar = (botones: HTMLElement[], cual: number) => botones.forEach((b, i) => b.setAttribute('aria-pressed', String(i === cual)));

  for (const s of document.querySelectorAll<HTMLElement>('[data-pantallas]')) {
    const botones = [...s.querySelectorAll<HTMLElement>('[data-estado]')];
    botones.forEach((b, i) => b.addEventListener('click', () => {
      marcar(botones, i);
      for (const g of s.querySelectorAll('.capas')) [...g.children].forEach((x, k) => x.classList.toggle('viva', k === i));
    }));
  }
}
