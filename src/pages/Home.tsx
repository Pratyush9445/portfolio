import { memo, useEffect, useRef } from 'react';
import { Hero } from '../sections/Hero';
import { island } from '../utils/islands';

const About = island('about', () => import('../sections/About').then((m) => ({ default: m.About })));
const Experience = island('experience', () => import('../sections/Experience').then((m) => ({ default: m.Experience })));
const Projects = island('projects', () => import('../sections/Projects').then((m) => ({ default: m.Projects })));
const Skills = island('skills', () => import('../sections/Skills').then((m) => ({ default: m.Skills })));
const Certifications = island('certifications', () => import('../sections/Certifications').then((m) => ({ default: m.Certifications })));
const Education = island('education', () => import('../sections/Education').then((m) => ({ default: m.Education })));
const Activity = island('activity', () => import('../sections/Activity').then((m) => ({ default: m.Activity })));
const Writing = island('writing', () => import('../sections/Writing').then((m) => ({ default: m.Writing })));
const Contact = island('contact', () => import('../sections/Contact').then((m) => ({ default: m.Contact })));

// memo: a hash change must not re-render sections that are still waiting to hydrate.
export default memo(function Home() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !root.current) return;
    const el = root.current;
    const undo: (() => void)[] = [];
    let cancelled = false;
    import('../animations/hero').then(({ revealHeadline, parallax }) => {
      if (cancelled) return;
      undo.push(parallax(el));
      // Only while the loader still covers the page, so visible text never blinks out.
      if (document.documentElement.classList.contains('is-loading') && performance.now() < 1300) {
        undo.push(revealHeadline(el, Math.max(0, 1.05 - performance.now() / 1000)));
      }
    });
    return () => { cancelled = true; undo.forEach((fn) => fn()); };
  }, []);

  return (
    <div ref={root}>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Certifications />
      <Education />
      <Activity />
      <Writing />
      <Contact />
    </div>
  );
});
