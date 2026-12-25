import { useEffect, useRef } from 'react';
import type { FigureName } from '../../data/types';
import { useInView } from '../../hooks/useInView';

interface FigureProps { name: FigureName; play?: boolean; intensity?: number; className?: string }

/**
 * An interactive line figure from Hairline (@lucasmarkes/hairline). The library loads
 * when the first figure nears the viewport. Figures here are decorative, so they are
 * hidden from assistive tech; the text beside them carries the meaning.
 */
export function Figure({ name, play = false, intensity = 0.6, className = '' }: FigureProps) {
  const [box, inView] = useInView<HTMLDivElement>('200px 0px');
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!inView) return;
    let figure: { destroy(): void } | undefined;
    let cancelled = false;
    import('./figures').then((figures) => {
      if (!cancelled && host.current) figure = figures[name](host.current, { play, intensity });
    });
    return () => { cancelled = true; figure?.destroy(); };
  }, [inView, name, play, intensity]);

  return (
    <div ref={box} aria-hidden="true" className={`hairline-fig aspect-[5/4] ${className}`}>
      <div ref={host} />
    </div>
  );
}
