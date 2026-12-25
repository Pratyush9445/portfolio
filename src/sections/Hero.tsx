import { Button } from '@astryxdesign/core/Button';
import { StatusDot } from '@astryxdesign/core/StatusDot';
import { ArrowDown, Download } from 'lucide-react';
import { Suspense, lazy, useEffect, useState } from 'react';
import { Figure } from '../components/hairline/Figure';
import { LazyVisible } from '../components/ui/LazyVisible';
import { Magnetic } from '../components/ui/Magnetic';
import { TechIcon } from '../components/ui/TechIcon';
import { Terminal } from '../components/Terminal';
import { siteConfig } from '../config/siteConfig';
import { profile } from '../data/profile';
import { skillGroups } from '../data/skills';
import { socialLinks } from '../data/socialLinks';
import { useReducedMotion } from '../hooks/useMedia';

const GrowthChart = lazy(() => import('../components/GrowthChart'));
const { headline, support } = profile.hero;
const marquee = skillGroups.flatMap((g) => g.skills).filter((s) => s.icon && s.level !== 'learning');

/** Grid cells that glow behind the hero, as [column, row] on the 44px grid. */
const pulses = [[2, 2], [7, 5], [13, 1], [18, 7], [23, 3], [26, 9], [10, 11], [20, 13]] as const;

export function Hero() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (held || reduced) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % headline.length), 4600);
    return () => clearInterval(timer);
  }, [held, reduced]);

  const current = headline[active]!;

  return (
    <section id="home" aria-labelledby="hero-title" className="relative">
      <div className="frame overflow-hidden">
        <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(90%_80%_at_70%_30%,#000,transparent)]">
          {pulses.map(([x, y], i) => (
            <span key={i} className="pulse-cell" style={{ left: x * 44 + 1, top: y * 44 + 1, animationDelay: `${i * 0.85}s` }} />
          ))}
        </div>

        <div className="pad relative grid gap-x-8 gap-y-10 pb-14 pt-28 md:pt-36 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:pb-20">
          <div>
            {profile.availability.open && (
              <p className="mb-7 flex items-center gap-2.5 text-sm">
                <StatusDot variant="success" label="Available" isPulsing />
                {profile.availability.short}
              </p>
            )}
            <h1 id="hero-title" className="display" onPointerLeave={() => setHeld(false)}>
              {headline.map(({ verb }, i) => (
                <span
                  key={verb}
                  data-line
                  onPointerEnter={() => { setActive(i); setHeld(true); }}
                  className={`block w-fit pb-[0.08em] transition-colors duration-500 ${i === active ? 'text-primary' : 'text-[light-dark(#71717a,#71717a)]'}`}
                >
                  I {verb}.{' '}
                </span>
              ))}
            </h1>
            <p className="lede mt-8 max-w-[52ch]">{support}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic><Button size="lg" variant="primary" label="Explore projects" href="/#projects" endContent={<ArrowDown size={16} />} /></Magnetic>
              <Magnetic><Button size="lg" variant="secondary" label="Download resume" href={siteConfig.resume} icon={<Download size={16} />} {...{ download: '' }} /></Magnetic>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {socialLinks.map((l) => (
                <li key={l.id}><a className="link inline-block py-1" href={l.href} rel="me noopener">{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div data-parallax="60" data-parallax-start="top top" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} className="mx-auto w-full max-w-[400px] max-lg:-mt-8 lg:max-w-[520px]">
            <Figure key={current.figure} name={current.figure} play intensity={0.75} className="hero-figure" />
            <p className="mono dim mt-4 min-h-[2.6em] text-center" aria-hidden="true">{current.caption}</p>
          </div>
        </div>
      </div>

      <div className="border-y border-border">
        <div className="frame cells lg:grid-cols-[7fr_5fr]">
          <div className="cell"><Terminal /></div>
          <div className="cell">
            <LazyVisible className="h-[380px]" margin="0px">
              <Suspense fallback={null}><GrowthChart /></Suspense>
            </LazyVisible>
          </div>
        </div>
      </div>

      <div className="frame py-7">
        <div className="marquee" role="list" aria-label="Technologies in use">
          {[0, 1].map((copy) => (
            <div key={copy} className="marquee-track" aria-hidden={copy === 1 || undefined}>
              {marquee.map((s) => (
                <span key={s.name} role={copy === 0 ? 'listitem' : undefined} className="dim flex items-center gap-2.5 whitespace-nowrap px-6 text-sm">
                  <TechIcon icon={s.icon} name={s.name} size={18} />
                  {s.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
