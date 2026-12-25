import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Tooltip } from '@astryxdesign/core/Tooltip';
import { useState } from 'react';
import { Section } from '../components/ui/Section';
import { TechIcon } from '../components/ui/TechIcon';
import { levelMeta, skillGroups } from '../data/skills';
import type { Skill, SkillLevel } from '../data/types';

const look: Record<SkillLevel, string> = {
  proficient: 'border-[var(--color-text-primary)] text-primary',
  applied: 'border-[var(--color-border-emphasized)] text-primary',
  learning: 'border-dashed border-[var(--color-border-emphasized)] text-secondary',
};
const levels: SkillLevel[] = ['proficient', 'applied', 'learning'];

function Chip({ skill }: { skill: Skill }) {
  const chip = (
    <span className={`skill-chip inline-flex h-10 items-center gap-2.5 rounded-[4px] border px-3 text-sm transition-colors hover:bg-[var(--raised)] ${look[skill.level]}`}>
      <TechIcon icon={skill.icon} name={skill.name} />
      {skill.name}
      <span className="sr-only"> ({levelMeta[skill.level].label})</span>
    </span>
  );
  return <Tooltip content={skill.note ? `Used in ${skill.note}` : levelMeta[skill.level].label}>{chip}</Tooltip>;
}

export function Skills() {
  const [level, setLevel] = useState<'all' | SkillLevel>('all');
  const groups = skillGroups
    .map((g) => ({ ...g, skills: g.skills.filter((s) => level === 'all' || s.level === level).sort((a, b) => levels.indexOf(a.level) - levels.indexOf(b.level)) }))
    .filter((g) => g.skills.length > 0);

  return (
    <Section id="skills" title="Skills, sorted by how well I know them" intro="Three levels instead of percentages. The border shows which is which.">
      <div className="pad flex flex-wrap items-center justify-between gap-x-8 gap-y-5 pb-8">
        <div className="filters">
          <SegmentedControl label="Filter by level" value={level} onChange={(v) => setLevel(v as typeof level)}>
            <SegmentedControlItem value="all" label="All" />
            {levels.map((l) => <SegmentedControlItem key={l} value={l} label={levelMeta[l].label} />)}
          </SegmentedControl>
        </div>
        <ul className="dim flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {levels.map((l) => (
            <li key={l} className="flex items-center gap-2"><span aria-hidden="true" className={`h-3.5 w-6 rounded-[2px] border ${look[l]}`} />{levelMeta[l].description}</li>
          ))}
        </ul>
      </div>
      <div className="border-t border-border">
        {groups.map((g) => (
          <div key={g.id} className="pad grid gap-4 border-b border-border py-6 last:border-b-0 md:grid-cols-[220px_1fr] md:py-7" data-reveal>
            <h3 className="font-medium md:pt-2">{g.title}</h3>
            <ul className="flex flex-wrap gap-2.5">{g.skills.map((s) => <li key={s.name}><Chip skill={s} /></li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
