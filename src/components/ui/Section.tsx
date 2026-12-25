import type { ReactNode } from 'react';
import { Scramble } from './Scramble';

export function Rule({ draw = true }: { draw?: boolean }) {
  return (
    <div className="rule" data-draw={draw || undefined} aria-hidden="true">
      <span className="cross cross-l" />
      <span className="cross cross-r" />
    </div>
  );
}

interface SectionProps { id: string; title: string; intro?: ReactNode; action?: ReactNode; children: ReactNode }

export function Section({ id, title, intro, action, children }: SectionProps) {
  return (
    <>
      <Rule />
      <section id={id} aria-labelledby={`${id}-title`} className="frame">
        <header className="pad grid gap-x-10 gap-y-5 pb-12 pt-20 md:grid-cols-[1.4fr_1fr] md:items-end md:pb-16 md:pt-32">
          <h2 id={`${id}-title`} className="h-section" data-reveal>
            <Scramble text={title} />
          </h2>
          {(intro || action) && (
            <div className="flex flex-col items-start gap-5" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              {intro && <p className="lede max-w-[46ch]">{intro}</p>}
              {action}
            </div>
          )}
        </header>
        {children}
      </section>
    </>
  );
}
