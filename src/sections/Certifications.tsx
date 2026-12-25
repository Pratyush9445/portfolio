import { Button } from '@astryxdesign/core/Button';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { useState } from 'react';
import { Guilloche } from '../components/Guilloche';
import { Section } from '../components/ui/Section';
import { certifications } from '../data/certifications';
import type { Certification } from '../data/types';
import { spotlight } from '../hooks/useSpotlight';
import { formatMonth } from '../utils/date';

const earned = certifications.filter((c) => c.status === 'earned');
const ongoing = certifications.filter((c) => c.status === 'in-progress');
const topics = ['All', ...new Set(earned.map((c) => c.topic))];

function Preview({ cert }: { cert: Certification }) {
  const rows = [
    ['Provider', cert.provider],
    ['Topic', cert.topic],
    ['Completed', cert.date && formatMonth(cert.date)],
    ['Credential ID', cert.credentialId],
  ].filter((r): r is [string, string] => Boolean(r[1]));
  return (
    <div className="p-5">
      {cert.image
        ? <img src={cert.image} alt={`${cert.title} certificate from ${cert.provider}`} className="w-full border border-border" />
        : (
          <div className="relative grid aspect-[16/9] place-items-center overflow-hidden border border-border bg-surface">
            <Guilloche seed={cert.id} className="absolute h-[150%] text-[var(--color-border-emphasized)]" />
            <p className="relative bg-surface px-4 py-2 text-center">{cert.provider}</p>
          </div>
        )}
      <dl className="mt-5 border-t border-border text-sm">
        {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-6 border-b border-border py-2.5"><dt className="dim">{k}</dt><dd className="text-right">{v}</dd></div>)}
      </dl>
      <div className="mt-5">
        {cert.verifyUrl
          ? <Button label="Verify credential" variant="primary" href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" />
          : <p className="dim text-sm">The certificate is available on request.</p>}
      </div>
    </div>
  );
}

export function Certifications() {
  const [topic, setTopic] = useState('All');
  const [open, setOpen] = useState(false);
  const [cert, setCert] = useState<Certification | null>(null);
  const shown = earned.filter((c) => topic === 'All' || c.topic === topic);

  return (
    <Section id="certifications" title="Certifications" intro="Courses and job simulations completed alongside the degree.">
      <div className="pad filters pb-6">
        <SegmentedControl label="Filter by topic" value={topic} onChange={setTopic}>
          {topics.map((t) => <SegmentedControlItem key={t} value={t} label={t} />)}
        </SegmentedControl>
      </div>
      <ul className="cells border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c, i) => (
          <li key={c.id} className="cell spot group" data-reveal style={{ '--i': i % 3 } as React.CSSProperties} {...spotlight}>
            <button type="button" onClick={() => { setCert(c); setOpen(true); }} className="flex h-full min-h-[230px] w-full cursor-pointer flex-col justify-between cell-pad text-left focus-visible:outline-offset-[-4px]">
              <Guilloche seed={c.id} className="absolute -right-14 -top-14 size-52 text-[var(--color-border-emphasized)] transition-transform duration-[1400ms] ease-out group-hover:rotate-45" />
              <span className="relative text-sm">{c.provider}</span>
              <span className="relative">
                <span className="h-card block max-w-[22ch]">{c.title}</span>
                <span className="link dim mt-3 inline-block text-sm">View details</span>
              </span>
            </button>
          </li>
        ))}
        {/* Fills the last row so the shared rules stay closed. */}
        {shown.length % 3 !== 0 && Array.from({ length: 3 - (shown.length % 3) }, (_, i) => <li key={`fill-${i}`} aria-hidden="true" className="cell hidden lg:block" />)}
        {shown.length % 2 !== 0 && <li aria-hidden="true" className="cell hidden sm:block lg:hidden" />}
      </ul>

      {ongoing.length > 0 && (
        <div className="pad border-t border-border py-10">
          <h3 className="h-card">Currently learning</h3>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {ongoing.map((c) => <li key={c.id} className="flex justify-between gap-4 border border-dashed border-border p-4"><span>{c.title}</span><span className="dim">{c.provider}</span></li>)}
          </ul>
        </div>
      )}

      <Dialog isOpen={open} onOpenChange={setOpen} width={520} padding={0}>
        {cert && <><DialogHeader title={cert.title} onOpenChange={setOpen} hasDivider /><Preview cert={cert} /></>}
      </Dialog>
    </Section>
  );
}
