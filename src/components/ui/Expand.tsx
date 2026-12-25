import { AnimatePresence, m } from 'framer-motion';
import type { ReactNode } from 'react';

/** Animated height for accordions. Closed content is removed from the page. */
export function Expand({ open, id, children }: { open: boolean; id: string; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <m.div id={id} key="content" className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}>
          {children}
        </m.div>
      )}
    </AnimatePresence>
  );
}

export function PlusMinus({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative block size-3.5 flex-none">
      <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
      <span className={`absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-300 ${open ? 'scale-y-0' : ''}`} />
    </span>
  );
}
