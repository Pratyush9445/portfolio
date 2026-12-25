import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { socialLinks } from '../data/socialLinks';
import { Monogram } from './ui/Monogram';
import { Rule } from './ui/Section';
import { SmartLink } from './ui/SmartLink';

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', { timeZone: profile.timeZone, hour: '2-digit', minute: '2-digit' });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 10_000);
    return () => clearInterval(timer);
  }, []);
  return <span className="tabular-nums">{time ?? '--:--'} IST</span>;
}

export function Footer() {
  return (
    <footer className="no-print">
      <Rule />
      <div className="frame overflow-hidden">
        <div className="pad grid gap-10 py-14 md:grid-cols-[1fr_auto] md:items-end">
          <div className="space-y-4">
            <Monogram size={72} />
            <p className="dim text-sm">{profile.name}. {profile.location}, <LocalTime /></p>
          </div>
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
            <li><SmartLink className="link inline-block py-1" href="/projects">Projects</SmartLink></li>
            <li><SmartLink className="link inline-block py-1" href="/blog">Writing</SmartLink></li>
            <li><SmartLink className="link inline-block py-1" href="/resume">Resume</SmartLink></li>
            {socialLinks.map((l) => <li key={l.id}><a className="link inline-block py-1" href={l.href} rel="me noopener">{l.label}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
