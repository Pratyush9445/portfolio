import { Suspense, type ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';

/** Mounts children shortly before they scroll into view. Give it the final height to avoid layout shift. */
export function LazyVisible({ children, className = '', fallback = null, margin = '300px 0px' }: { children: ReactNode; className?: string; fallback?: ReactNode; margin?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(margin);
  return (
    <div ref={ref} className={className}>
      {inView ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}
    </div>
  );
}
