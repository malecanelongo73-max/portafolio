/** Flor de borde ondulado: un círculo cuyo radio sube y baja. Centro en 0,0. */
export const flor = (petalos: number, radio: number, onda = 6) => {
  const n = petalos * 10;
  const p = Array.from({ length: n }, (_, i): [number, number] => {
    const t = (i / n) * Math.PI * 2, r = radio + onda * Math.cos(petalos * t);
    return [r * Math.cos(t), r * Math.sin(t)];
  });
  const f = (v: number) => v.toFixed(1), medio = (i: number) => { const a = p[i % n]!, b = p[(i + 1) % n]!; return `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`; };
  return `M${medio(n - 1)}${p.map((q, i) => `Q${f(q[0])} ${f(q[1])} ${medio(i)}`).join('')}Z`;
};
