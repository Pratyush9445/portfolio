/** A line rosette like the ones printed on certificates, drawn from the entry's id so each is unique. */
export function Guilloche({ seed, className = '' }: { seed: string; className?: string }) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const petals = 5 + (h % 7);
  const inner = 14 + ((h >>> 4) % 10);
  const depth = 10 + ((h >>> 9) % 12);
  const ring = (offset: number) => {
    let d = '';
    for (let i = 0; i <= 180; i++) {
      const a = (i / 180) * Math.PI * 2;
      const r = inner + offset * 3.4 + depth * Math.sin(petals * a + offset * 0.55);
      d += `${i ? 'L' : 'M'}${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`;
    }
    return d + 'Z';
  };
  return (
    <svg viewBox="0 0 100 100" className={`overflow-visible ${className}`} fill="none" stroke="currentColor" strokeWidth={0.3} aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={ring(i)} />)}
    </svg>
  );
}
