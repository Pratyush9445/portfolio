import { Button } from '@astryxdesign/core/Button';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { ArrowUpRight } from 'lucide-react';
import { m, useSpring } from 'framer-motion';
import { useState, type PointerEvent } from 'react';
import type { Project, ProjectArea } from '../../data/types';
import { useRichMotion } from '../../hooks/useMedia';
import { Figure } from '../hairline/Figure';
import { Expand, PlusMinus } from '../ui/Expand';
import { Architecture } from './Architecture';
import { Status } from './Status';

const areas: ('All' | ProjectArea)[] = ['All', 'Platform', 'Data', 'AI', 'Full-stack'];

/** A dense, filterable list. Rows show a figure on hover and open to a short case study. */
export function ProjectList({ projects, as: Heading }: { projects: Project[]; as: 'h3' | 'h4' }) {
  const Sub = Heading === 'h3' ? 'h4' : 'h5';
  const [area, setArea] = useState<(typeof areas)[number]>('All');
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<Project | null>(null);
  const rich = useRichMotion();
  const x = useSpring(0, { stiffness: 260, damping: 30 });
  const y = useSpring(0, { stiffness: 260, damping: 30 });

  const shown = projects.filter((p) => area === 'All' || p.area === area);

  const track = (e: PointerEvent<HTMLElement>) => {
    if (!rich) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(Math.min(e.clientX - r.left + 28, r.width - 290));
    y.set(e.clientY - r.top - 120);
  };

  return (
    <div>
      <div className="pad flex flex-wrap items-center justify-between gap-4 pb-6">
        <div className="filters">
          <SegmentedControl label="Filter by area" value={area} onChange={(v) => { setArea(v as typeof area); setOpen(null); }}>
            {areas.map((a) => <SegmentedControlItem key={a} value={a} label={a} />)}
          </SegmentedControl>
        </div>
        <p className="mono dim" aria-live="polite">{shown.length} {shown.length === 1 ? 'entry' : 'entries'}</p>
      </div>

      <div className="relative" onPointerMove={track} onPointerLeave={() => setHover(null)}>
        <ul className="border-t border-border">
          {shown.map((p) => {
            const isOpen = open === p.slug;
            const panel = `project-${p.slug}`;
            return (
              <li key={p.slug} className="border-b border-border">
                <Heading>
                  <button
                    type="button" aria-expanded={isOpen} aria-controls={isOpen ? panel : undefined}
                    onClick={() => { setOpen(isOpen ? null : p.slug); setHover(null); }}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && !open && setHover(p)}
                    className="pad group grid w-full cursor-pointer grid-cols-[2rem_1fr_auto] items-center gap-x-4 gap-y-1 py-5 text-left transition-colors hover:bg-surface md:grid-cols-[3rem_minmax(0,1.3fr)_minmax(0,1fr)_7rem_1rem]"
                  >
                    <span className="mono dim">{p.no}</span>
                    <span className="h-card transition-transform duration-300 group-hover:translate-x-1.5">{p.title}</span>
                    <span className="mono dim hidden truncate md:block">{p.stack.slice(0, 3).join(', ')}</span>
                    <span className="dim col-start-2 row-start-2 md:col-start-auto md:row-start-auto"><Status status={p.status} /></span>
                    <span className="col-start-3 row-start-1 md:col-start-5"><PlusMinus open={isOpen} /></span>
                  </button>
                </Heading>
                <Expand open={isOpen} id={panel}>
                  <div className="pad pb-10 pt-2 md:pl-[calc(var(--gutter)+4rem)]">
                    <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
                      <div><Sub className="font-medium">Problem</Sub><p className="dim mt-1.5">{p.problem}</p></div>
                      <div><Sub className="font-medium">Design</Sub><p className="dim mt-1.5">{p.solution}</p></div>
                    </div>
                    <div className="mt-8"><Architecture project={p} /></div>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
                      <ul className="flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
                      <Button label="Read the full study" variant="secondary" href={`/projects/${p.slug}`} endContent={<ArrowUpRight size={15} />} />
                    </div>
                  </div>
                </Expand>
              </li>
            );
          })}
        </ul>

        {rich && (
          <m.div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 w-[260px] border border-border bg-body p-3" style={{ x, y }} animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.94 }} transition={{ duration: 0.18 }}>
            {hover && <Figure key={hover.slug} name={hover.figure} play />}
          </m.div>
        )}
      </div>
    </div>
  );
}
