import { StatusDot } from '@astryxdesign/core/StatusDot';
import { Suspense, lazy } from 'react';
import { Figure } from '../components/hairline/Figure';
import { LazyVisible } from '../components/ui/LazyVisible';
import { Section } from '../components/ui/Section';
import { profile } from '../data/profile';
import { socialLinks } from '../data/socialLinks';

const Questionnaire = lazy(() => import('../components/contact/Questionnaire'));

export function Contact() {
  return (
    <Section id="contact" title="Three quick questions" intro="No long form. Tell me who you are and I will write back.">
      <div className="cells border-t border-border lg:grid-cols-[1fr_1.9fr]">
        <div className="cell flex flex-col justify-between gap-8 cell-pad">
          <Figure name="router" className="mx-auto max-w-[300px]" />
          <div>
            <p className="flex items-center gap-2.5 text-sm"><StatusDot variant="success" label="Available" />{profile.availability.short}</p>
            <ul className="mt-5 border-t border-border text-sm">
              {socialLinks.map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-4 border-b border-border py-1.5"><span className="dim">{l.label}</span><a className="link py-1.5 text-right [overflow-wrap:anywhere]" href={l.href} rel="me noopener">{l.handle}</a></li>
              ))}
              <li className="flex items-center justify-between gap-4 border-b border-border py-1.5"><span className="dim">Phone</span><a className="link py-1.5" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
            </ul>
          </div>
        </div>
        <LazyVisible className="cell min-h-[480px]"><Suspense fallback={null}><Questionnaire /></Suspense></LazyVisible>
      </div>
    </Section>
  );
}
