import { lazy } from 'react';
import { posts } from 'virtual:posts';
import { Bars } from '../components/Bars';
import { Counter } from '../components/ui/Counter';
import { LazyVisible } from '../components/ui/LazyVisible';
import { Section } from '../components/ui/Section';
import { siteConfig } from '../config/siteConfig';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';

const GitHubPanels = lazy(() => import('../components/GitHubPanels'));
const { githubUsername, leetcodeUsername } = siteConfig;

const learning = skillGroups
  .map((g) => ({ name: g.title, count: g.skills.filter((s) => s.level === 'learning').length }))
  .filter((g) => g.count > 0)
  .sort((a, b) => b.count - a.count)
  .slice(0, 6);

const stats = [
  { value: projects.filter((p) => p.status === 'In Progress').length, label: 'projects in progress' },
  { value: projects.filter((p) => p.status === 'Completed').length, label: 'projects completed' },
  { value: projects.filter((p) => p.status === 'Concept').length, label: 'design studies' },
  { value: posts.length, label: 'articles' },
].filter((s) => s.value > 0);

export function Activity() {
  return (
    <Section id="activity" title="What I am working on" intro="Counted from the work on this site.">
      <div className="cells border-t border-border md:grid-cols-3">
        <dl className="cell flex flex-col md:col-span-2">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-1 items-baseline justify-between gap-6 border-b border-border pad py-6 last:border-b-0">
              <dt className="dim text-lg">{s.label}</dt>
              <dd className="text-[clamp(2.75rem,6vw,4.75rem)] leading-none tracking-[-0.055em]"><Counter value={s.value} /></dd>
            </div>
          ))}
        </dl>
        <div className="cell cell-pad">
          <h3 className="h-card">Technologies being learned</h3>
          <p className="dim mb-6 mt-1 text-sm">By area</p>
          <Bars items={learning.map((l) => ({ ...l, name: l.name.replace('AI and machine learning', 'AI and ML').replace('Security and observability', 'Security').replace('DevOps and platform', 'DevOps').replace('Software engineering', 'Software').replace('Data engineering', 'Data') }))} unit="technologies" />
          {leetcodeUsername && <p className="mt-6 text-sm"><a className="link inline-block py-1" href={`https://leetcode.com/u/${leetcodeUsername}/`}>LeetCode profile</a></p>}
        </div>
      </div>
      {/* Live GitHub data appears once VITE_GITHUB_USERNAME is set. Nothing is shown before that. */}
      {githubUsername && (
        <LazyVisible className="cells border-t border-border md:grid-cols-3" fallback={<div className="cell min-h-[520px] md:col-span-3" />}>
          <GitHubPanels username={githubUsername} />
        </LazyVisible>
      )}
    </Section>
  );
}
