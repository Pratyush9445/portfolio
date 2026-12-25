import { m, useSpring } from 'framer-motion';
import type { PointerEvent, ReactNode } from 'react';
import { useRichMotion } from '../../hooks/useMedia';

/** Pulls its child a few pixels toward the cursor. */
export function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const rich = useRichMotion();
  const x = useSpring(0, { stiffness: 260, damping: 18 });
  const y = useSpring(0, { stiffness: 260, damping: 18 });
  const move = (e: PointerEvent<HTMLElement>) => {
    if (!rich) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <m.span className="inline-flex" style={{ x, y }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </m.span>
  );
}
