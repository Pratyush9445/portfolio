import { Figure } from '../components/hairline/Figure';
import { Section } from '../components/ui/Section';
import { education } from '../data/education';
import { profile } from '../data/profile';
import { spotlight } from '../hooks/useSpotlight';
import { formatRange } from '../utils/date';

const { about, availability } = profile;
const degree = education[0]!;
const cell = 'cell spot cell-pad';

export function About() {
  return (
    <Section id="about" title="Backend at the core, data all around it">
      <div className="cells border-t border-border md:grid-cols-6" data-reveal>
        <div className={`${cell} md:col-span-4 md:row-span-2 flex flex-col justify-between gap-12`} {...spotlight}>
          <p className="max-w-[24ch] text-[clamp(1.6rem,3.1vw,2.6rem)] leading-[1.12] tracking-[-0.035em]">{about.intro}</p>
          <p className="lede max-w-[56ch]">{about.more}</p>
        </div>
        <div className={`${cell} md:col-span-2 !p-0`} {...spotlight}>
          <Figure name="stack" className="mx-auto max-w-[300px] p-4" />
        </div>
        <div className={`${cell} md:col-span-2`} {...spotlight}>
          <h3 className="dim text-sm">Studying</h3>
          <p className="h-card mt-3">{degree.qualification} {degree.specialization}</p>
          <p className="dim mt-1.5">{degree.institution}, Chennai</p>
          <p className="mono dim mt-4">{formatRange(degree.start, degree.end)}</p>
        </div>
        <div className={`${cell} md:col-span-3`} {...spotlight}>
          <h3 className="h-card">{about.philosophy.title}</h3>
          <p className="dim mt-3 max-w-[48ch]">{about.philosophy.body}</p>
        </div>
        <div className={`${cell} md:col-span-3`} {...spotlight}>
          <h3 className="h-card">How I approach a problem</h3>
          <ol className="dim mt-3 space-y-1.5">
            {about.approach.map((step, i) => (
              <li key={step} className="flex gap-3"><span className="mono pt-0.5">{i + 1}</span>{step}</li>
            ))}
          </ol>
        </div>
        <div className={`${cell} md:col-span-2`} {...spotlight}>
          <h3 className="h-card">Looking for</h3>
          <p className="dim mt-3">{about.objective}</p>
          <p className="dim mt-3">{availability.detail}</p>
        </div>
        <div className={`${cell} md:col-span-2`} {...spotlight}>
          <h3 className="h-card">Interests</h3>
          <ul className="mt-4 flex flex-wrap gap-2">{about.interests.map((x) => <li key={x} className="tag">{x}</li>)}</ul>
        </div>
        <div className={`${cell} md:col-span-2`} {...spotlight}>
          <h3 className="h-card">Learning now</h3>
          <ul className="mt-4 flex flex-wrap gap-2">{about.learning.map((x) => <li key={x} className="tag border-dashed">{x}</li>)}</ul>
        </div>
      </div>
    </Section>
  );
}
