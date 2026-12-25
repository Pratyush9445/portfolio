import type { ReactNode } from 'react';
import { Scramble } from './Scramble';

export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="frame pad pb-12 pt-32 md:pb-16 md:pt-44">
      <h1 className="max-w-[16ch] text-[clamp(2.6rem,7.4vw,6rem)] leading-[0.98] tracking-[-0.055em]"><Scramble text={title} /></h1>
      {intro && <p className="lede mt-6 max-w-[56ch]">{intro}</p>}
      {children}
    </header>
  );
}
