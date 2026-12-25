import { useEffect, useRef } from 'react';
import { useInView } from '../../hooks/useInView';

export function Counter({ value, pad = 0 }: { value: number; pad?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const out = useRef<HTMLSpanElement>(null);
  const text = String(value).padStart(pad, '0');
  useEffect(() => {
    const el = out.current;
    if (!inView || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      el.textContent = String(Math.round(value * (1 - (1 - t) ** 4))).padStart(pad, '0');
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); el.textContent = text; };
  }, [inView, value, pad, text]);
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span ref={out} aria-hidden="true">{text}</span>
    </span>
  );
}
