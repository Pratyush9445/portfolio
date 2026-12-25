import { Button } from '@astryxdesign/core/Button';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useParams } from 'react-router';
import { Architecture } from '../components/projects/Architecture';
import { Status } from '../components/projects/Status';
import { Figure } from '../components/hairline/Figure';
import { SmartLink } from '../components/ui/SmartLink';
import { projects } from '../data/projects';
import { formatRange } from '../utils/date';
import NotFound from './NotFound';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="pad grid gap-x-10 gap-y-5 border-t border-border py-12 md:grid-cols-[1fr_2.2fr] md:py-16" data-reveal>
      <h2 className="text-2xl tracking-[-0.03em]">{title}</h2>
      <div className="max-w-[68ch]">{children}</div>
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) return <NotFound />;
  const next = projects[(index + 1) % projects.length]!;
  const isConcept = project.status === 'Concept';

  return (
    <article className="frame">
      <header className="pad grid items-end gap-10 pb-12 pt-28 lg:grid-cols-[1.7fr_1fr] lg:pt-36">
        <div>
          <SmartLink href="/projects" className="dim inline-flex items-center gap-2 py-1 text-sm hover:text-primary"><ArrowLeft size={15} /> All projects</SmartLink>
          <h1 className="mt-8 max-w-[18ch] text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[1] tracking-[-0.05em]">{project.title}</h1>
          <p className="lede mt-6 max-w-[56ch]">{project.summary}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Status status={project.status} />
            {project.period && <span className="mono dim">{formatRange(project.period.start, project.period.end)}</span>}
            {project.links.live && <Button label="Visit live site" variant="primary" href={project.links.live} endContent={<ArrowUpRight size={15} />} />}
            {project.links.github && <Button label="View source" variant="secondary" href={project.links.github} endContent={<ArrowUpRight size={15} />} />}
          </div>
          {isConcept && <p className="dim mt-7 max-w-[56ch] border-l border-[var(--color-text-primary)] pl-4 text-[0.95rem]">This is a design study. It describes how the system would be built and has not been implemented.</p>}
        </div>
        <Figure name={project.figure} play className="mx-auto max-w-[400px]" />
      </header>

      <section className="border-t border-border" aria-label="Architecture">
        <div className="pad py-10 md:py-14"><Architecture project={project} /></div>
      </section>

      <Block title="Problem"><p className="text-lg leading-relaxed">{project.problem}</p></Block>
      <Block title={isConcept ? 'Proposed solution' : 'Solution'}><p className="text-lg leading-relaxed">{project.solution}</p></Block>
      <Block title="Implementation">
        <ol className="divide-y divide-border border-y border-border">
          {project.implementation.map((step, i) => <li key={step} className="flex gap-5 py-4"><span className="mono dim pt-0.5">{i + 1}</span>{step}</li>)}
        </ol>
      </Block>
      <Block title="Engineering challenges">
        <div className="space-y-8">
          {project.challenges.map((c) => <div key={c.title}><h3 className="h-card">{c.title}</h3><p className="dim mt-2">{c.detail}</p></div>)}
        </div>
      </Block>
      <Block title="Key features">
        <ul className="grid gap-px border border-border bg-[var(--line)] sm:grid-cols-2">{project.features.map((f) => <li key={f} className="bg-body p-4">{f}</li>)}</ul>
      </Block>
      <Block title="Stack"><ul className="flex flex-wrap gap-2">{project.stack.map((s) => <li key={s} className="tag">{s}</li>)}</ul></Block>

      <SmartLink href={`/projects/${next.slug}`} className="pad group flex items-center justify-between gap-6 border-t border-border py-12 transition-colors hover:bg-surface md:py-16">
        <span><span className="dim text-sm">Next</span><span className="mt-2 block text-[clamp(1.5rem,3.4vw,2.6rem)] leading-tight tracking-[-0.04em]">{next.title}</span></span>
        <ArrowRight size={28} strokeWidth={1.25} className="flex-none transition-transform duration-300 group-hover:translate-x-2" />
      </SmartLink>
    </article>
  );
}
