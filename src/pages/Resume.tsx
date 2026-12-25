import { Button } from '@astryxdesign/core/Button';
import { Download } from 'lucide-react';
import type { ReactNode } from 'react';
import { siteConfig } from '../config/siteConfig';
import { certifications } from '../data/certifications';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';
import { socialLinks } from '../data/socialLinks';
import { formatMonth, formatRange } from '../utils/date';

function Part({ title, children }: { title: string; children: ReactNode }) {
  return <section className="resume-part"><h2>{title}</h2><div>{children}</div></section>;
}

function Row({ title, meta, children }: { title: string; meta?: string; children?: ReactNode }) {
  return <div className="resume-row"><div className="resume-head"><h3>{title}</h3>{meta && <span className="mono flex-none">{meta}</span>}</div>{children}</div>;
}

/** Built from the same data files as the site. `npm run resume` prints it to the PDF in /public. */
export default function Resume() {
  const known = skillGroups.map((g) => ({ title: g.title, names: g.skills.filter((s) => s.level !== 'learning').map((s) => s.name) })).filter((g) => g.names.length);
  return (
    <div className="px-4 pb-24 pt-28 print:p-0">
      <div className="no-print mx-auto mb-6 flex max-w-[820px] justify-end">
        <Button label="Download PDF" variant="primary" href={siteConfig.resume} icon={<Download size={15} />} {...{ download: '' }} />
      </div>
      <article className="resume">
        <header>
          <h1>{profile.name}</h1>
          <p>{profile.role}, {profile.location}</p>
          <p className="resume-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a><span>{profile.phone}</span>
            {socialLinks.filter((l) => l.id !== 'email').map((l) => <a key={l.id} href={l.href}>{l.href.replace(/^https:\/\/|\/$/g, '')}</a>)}
            <a href={siteConfig.url}>{siteConfig.url.replace('https://', '')}</a>
          </p>
        </header>
        <Part title="Profile"><p>{profile.about.intro} {profile.availability.short}.</p></Part>
        <Part title="Experience">
          {experience.map((e) => <Row key={e.id} title={`${e.title}, ${e.company}`} meta={formatRange(e.start, e.end)}><ul>{e.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul></Row>)}
        </Part>
        <Part title="Projects">
          {projects.filter((p) => p.status !== 'Concept').map((p) => <Row key={p.slug} title={p.title} meta={p.period && formatRange(p.period.start, p.period.end)}><p>{p.summary}</p><p className="mono">{p.stack.join(', ')}</p></Row>)}
        </Part>
        <Part title="Skills"><dl>{known.map((g) => <div key={g.title}><dt>{g.title}</dt><dd>{g.names.join(', ')}</dd></div>)}</dl></Part>
        <Part title="Education">
          {education.map((e) => <Row key={e.id} title={e.institution} meta={`${formatMonth(e.start)} to ${formatMonth(e.end)}`}><p>{[e.qualification, e.specialization].filter(Boolean).join(', ')}. {e.location}{e.score ? `. ${e.score.label} ${e.score.value}` : ''}</p></Row>)}
        </Part>
        <Part title="Certifications"><p>{certifications.filter((c) => c.status === 'earned').map((c) => `${c.title} (${c.provider})`).join('; ')}</p></Part>
      </article>
    </div>
  );
}
