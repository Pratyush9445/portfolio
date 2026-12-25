import { m, useSpring, useTransform } from 'framer-motion';
import type { PointerEvent, ReactNode } from 'react';
import { useRichMotion } from '../../hooks/useMedia';

/** Tilts its content by at most a few degrees, following the cursor. */
export function Tilt({ children, max = 4, className = '' }: { children: ReactNode; max?: number; className?: string }) {
  const rich = useRichMotion();
  const px = useSpring(0, { stiffness: 180, damping: 22 });
  const py = useSpring(0, { stiffness: 180, damping: 22 });
  const rotateY = useTransform(px, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(py, [-0.5, 0.5], [max, -max]);
  const move = (e: PointerEvent<HTMLElement>) => {
    if (!rich) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <div className={`[perspective:1000px] ${className}`} onPointerMove={move} onPointerLeave={() => { px.set(0); py.set(0); }}>
      <m.div className="h-full" style={{ rotateX, rotateY }}>{children}</m.div>
    </div>
  );
}
