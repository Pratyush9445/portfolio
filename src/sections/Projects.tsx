import { ArrowUpRight } from 'lucide-react';
import { Figure } from '../components/hairline/Figure';
import { ProjectList } from '../components/projects/ProjectList';
import { Status } from '../components/projects/Status';
import { Section } from '../components/ui/Section';
import { SmartLink } from '../components/ui/SmartLink';
import { Tilt } from '../components/ui/Tilt';
import { projects } from '../data/projects';
import { spotlight } from '../hooks/useSpotlight';
import { formatRange } from '../utils/date';

const featured = projects.filter((p) => p.featured);
const studies = projects.filter((p) => !p.featured);

/** `as` keeps the heading order right: h3 under the home section title, h2 on the projects page. */
export function Featured({ as: Heading = 'h3' }: { as?: 'h2' | 'h3' }) {
  return (
    <div className="cells border-y border-border md:grid-cols-2">
      {featured.map((p, i) => (
        <article key={p.slug} className="cell spot group" data-reveal style={{ '--i': i } as React.CSSProperties} {...spotlight}>
          <div className="border-b border-border">
            <Tilt className="mx-auto max-w-[420px] px-8 py-6"><Figure name={p.figure} play={p.figure === 'phosphor'} /></Tilt>
          </div>
          <div className="cell-pad">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="mono dim">{p.period && formatRange(p.period.start, p.period.end)}</span>
              <Status status={p.status} />
            </div>
            <Heading className="mt-5 text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.12] tracking-[-0.035em]">
              <SmartLink href={`/projects/${p.slug}`} className="after:absolute after:inset-0">
                {p.title} <ArrowUpRight size={22} className="inline transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </SmartLink>
            </Heading>
            <p className="dim mt-3 max-w-[54ch]">{p.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
            {p.links.live && <p className="relative z-10 mt-6 w-fit text-sm"><a className="link inline-block py-1" href={p.links.live} rel="noopener">Visit the live site</a></p>}
          </div>
        </article>
      ))}
    </div>
  );
}

export function Studies({ as: Heading = 'h3' }: { as?: 'h2' | 'h3' }) {
  return (
    <>
      <div className="pad grid gap-4 pb-8 pt-16 md:grid-cols-[1.4fr_1fr] md:items-end md:pt-24">
        <Heading className="text-[clamp(1.6rem,3vw,2.4rem)] leading-tight tracking-[-0.035em]">Design studies</Heading>
        <p className="dim max-w-[46ch]">Architectures I am working through on paper: the problem, the design and the hard parts. These are concepts, and none of them has shipped.</p>
      </div>
      <ProjectList projects={studies} as={Heading === 'h2' ? 'h3' : 'h4'} />
    </>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Built outside of coursework, end to end.">
      <Featured />
      <Studies />
    </Section>
  );
}
