import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Expand, PlusMinus } from '../components/ui/Expand';
import { Section } from '../components/ui/Section';
import { SmartLink } from '../components/ui/SmartLink';
import { experience } from '../data/experience';
import { projects } from '../data/projects';
import type { Experience as Entry } from '../data/types';
import { duration, formatRange } from '../utils/date';

type Item = { sort: string; id: string } & ({ kind: 'role'; role: Entry } | { kind: 'project'; title: string; summary: string; slug: string; range: string; stack: string[] });

const items: Item[] = [
  ...experience.map((role) => ({ kind: 'role' as const, id: role.id, sort: role.start ?? '9999', role })),
  ...projects.filter((p) => p.period && p.status !== 'Concept').map((p) => ({
    kind: 'project' as const, id: p.slug, sort: p.period!.start, title: p.title, summary: p.summary, slug: p.slug, range: formatRange(p.period!.start, p.period!.end), stack: p.stack,
  })),
].sort((a, b) => b.sort.localeCompare(a.sort) || a.kind.localeCompare(b.kind) * -1);

const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('');

function Star({ items: list }: { items: Entry['achievements'] }) {
  return list.map((a) => (
    <dl key={a.action} className="cells mt-6 border border-border sm:grid-cols-2 xl:grid-cols-4">
      {(['situation', 'task', 'action', 'result'] as const).map((k) => (
        <div key={k} className="cell p-4">
          <dt className="text-sm font-medium capitalize">{k}</dt>
          <dd className="dim mt-1.5 text-sm">{a[k]}</dd>
        </div>
      ))}
    </dl>
  ));
}

function Role({ role }: { role: Entry }) {
  const [open, setOpen] = useState(true);
  const panel = `role-${role.id}`;
  const length = duration(role.start, role.end);
  return (
    <article className="border border-border bg-surface">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={open ? panel : undefined} onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center gap-4 p-5 text-left md:p-6">
          {role.logo ? <img src={role.logo} alt="" width={44} height={44} className="size-11 flex-none object-contain" /> : (
            <span aria-hidden="true" className="mono grid size-11 flex-none place-items-center border border-border">{initials(role.company)}</span>
          )}
          <span className="min-w-0 flex-1">
            <span className="h-card block">{role.title}</span>
            <span className="dim mt-0.5 block text-[0.95rem]">{role.company}{!role.published && ' (draft, not public)'}</span>
          </span>
          <PlusMinus open={open} />
        </button>
      </h3>
      <Expand open={open} id={panel}>
        <div className="border-t border-border p-5 md:p-6">
          <p className="mono dim">{[role.employmentType, role.location, length].filter(Boolean).join(', ')}</p>
          <p className="mt-4 max-w-[60ch]">{role.summary}</p>
          <ul className="dim mt-4 max-w-[64ch] list-disc space-y-1.5 pl-5">{role.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
          <Star items={role.achievements} />
          <ul className="mt-6 flex flex-wrap gap-2">{role.stack.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
          {role.links.length > 0 && <p className="mt-5 flex flex-wrap gap-5 text-sm">{role.links.map((l) => <SmartLink key={l.href} className="link" href={l.href}>{l.label}</SmartLink>)}</p>}
        </div>
      </Expand>
    </article>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience" intro="Turning raw data into decisions, one query at a time.">
      <div className="pad pb-24">
        <ol className="relative">
          <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-2 w-px bg-[var(--line)] md:left-[215px]">
            <span data-timeline-fill className="block h-full w-full origin-top bg-inverted" />
          </span>
          {items.map((item) => (
            <li key={item.id} className="relative grid gap-3 pb-12 pl-8 last:pb-0 md:grid-cols-[190px_1fr] md:gap-x-[58px] md:pl-0" data-reveal>
              <span aria-hidden="true" className="absolute left-0 top-1.5 size-[11px] rotate-45 border border-[var(--color-text-secondary)] bg-body md:left-[210px]" />
              <p className="mono dim pt-0.5 md:text-right">{item.kind === 'role' ? formatRange(item.role.start, item.role.end) : item.range}</p>
              {item.kind === 'role' ? <Role role={item.role} /> : (
                <article className="group relative border border-dashed border-border p-5 transition-colors hover:border-solid hover:border-[var(--color-border-emphasized)] md:p-6">
                  <p className="dim text-sm">Personal project</p>
                  <h3 className="h-card mt-1.5">
                    <SmartLink href={`/projects/${item.slug}`} className="after:absolute after:inset-0">{item.title} <ArrowUpRight size={16} className="inline transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></SmartLink>
                  </h3>
                  <p className="dim mt-2 max-w-[64ch]">{item.summary}</p>
                </article>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
