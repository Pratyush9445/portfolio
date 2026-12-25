import { ArrowUpRight } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { SmartLink } from '../components/ui/SmartLink';
import { achievements } from '../data/achievements';
import { education } from '../data/education';
import { spotlight } from '../hooks/useSpotlight';
import { formatMonth, monthsBetween } from '../utils/date';

const first = education.map((e) => e.start).sort()[0]!;
const last = education.map((e) => e.end).sort().at(-1)!;
const span = monthsBetween(first, last);
const pct = (d: string) => `${(monthsBetween(first, d) / span) * 100}%`;

export function Education() {
  return (
    <Section id="education" title="Education and achievements">
      <div className="pad pb-14">
        {/* Institutions on one shared time axis. */}
        <div aria-hidden="true" className="relative mb-12 hidden h-16 md:block" data-reveal>
          <span className="absolute inset-x-0 top-8 h-px bg-[var(--line)]" />
          {education.map((e) => (
            <span key={e.id} className="absolute top-8 h-px bg-inverted" style={{ left: pct(e.start), right: `calc(100% - ${pct(e.end)})` }}>
              <span className="absolute -left-1 -top-1 size-[9px] rotate-45 border border-[var(--color-text-primary)] bg-body" />
              <span className="absolute -right-1 -top-1 size-[9px] rotate-45 border border-[var(--color-text-primary)] bg-body" />
              <span className="mono dim absolute -top-8 left-0 whitespace-nowrap">{formatMonth(e.start)}</span>
              <span className="mono dim absolute right-0 top-4 whitespace-nowrap">{formatMonth(e.end)}</span>
            </span>
          ))}
        </div>
        <ol className="grid gap-px border border-border bg-[var(--line)] md:grid-cols-2">
          {education.map((e) => (
            <li key={e.id} className="cell spot cell-pad" data-reveal {...spotlight}>
              <p className="mono dim">{formatMonth(e.start)} to {formatMonth(e.end)}</p>
              <h3 className="mt-4 text-2xl tracking-[-0.03em]">{e.institution}</h3>
              <p className="mt-2">{[e.qualification, e.specialization].filter(Boolean).join(', ')}</p>
              <p className="dim">{e.location}</p>
              {e.score && <p className="mt-4">{e.score.label}: <strong className="font-medium">{e.score.value}</strong></p>}
              {e.coursework.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">{e.coursework.map((c) => <li key={c} className="tag">{c}</li>)}</ul>}
              {e.projects.length > 0 && (
                <p className="mt-5 text-sm">{e.projects.map((p) => <SmartLink key={p.slug} className="link inline-block py-1" href={`/projects/${p.slug}`}>{p.label}</SmartLink>)}</p>
              )}
            </li>
          ))}
        </ol>
        {achievements.length > 0 && (
          <ul className="mt-12">
            {achievements.map((a) => (
              <li key={a.id} className="group relative grid gap-x-10 gap-y-2 border-t border-border py-6 last:border-b md:grid-cols-[1fr_1.3fr_auto]" data-reveal>
                <h3 className="h-card">{a.href ? <SmartLink href={a.href} className="after:absolute after:inset-0">{a.title}</SmartLink> : a.title}</h3>
                <p className="dim">{a.detail}</p>
                {a.href && <ArrowUpRight size={18} aria-hidden="true" className="dim hidden transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:block" />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
