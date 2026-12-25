import { useEffect, useRef } from 'react';
import { useInView } from '../../hooks/useInView';

const GLYPHS = '/\\<>[]{}=+*_|01';

/** Decodes the text once when it scrolls into view. Assistive tech reads the plain text. */
export function Scramble({ text }: { text: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const visual = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = visual.current;
    if (!inView || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    const length = 520 + text.length * 14;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / length);
      if (now - last > 34 || t === 1) {
        last = now;
        const solved = Math.floor(t * text.length);
        el.textContent = [...text].map((c, i) => (i < solved || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join('');
      }
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); el.textContent = text; };
  }, [inView, text]);

  return (
    <span ref={ref} className="relative inline-block">
      {/* The real text holds the layout, so glyph widths never move the page. */}
      <span className="opacity-0">{text}</span>
      <span ref={visual} aria-hidden="true" className="absolute inset-0">{text}</span>
    </span>
  );
}
