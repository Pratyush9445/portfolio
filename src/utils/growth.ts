import { experience } from '../data/experience';
import { projects } from '../data/projects';
import { education } from '../data/education';
import { monthsBetween } from './date';

export interface GrowthPoint { month: string; t: number; total: number; label: string; added: string[] }

/**
 * Cumulative count of distinct technologies, taken only from dated work on this site:
 * published experience and projects that have a start date. Design studies are not counted.
 */
export function growthSeries(): GrowthPoint[] {
  const start = education[0]!.start;
  const events = [
    ...experience.filter((e) => e.start).map((e) => ({ month: e.start!, label: `${e.title}, ${e.company}`, stack: e.stack })),
    ...projects.filter((p) => p.period && p.status !== 'Concept').map((p) => ({ month: p.period!.start, label: p.title, stack: p.stack })),
  ].sort((a, b) => a.month.localeCompare(b.month));

  const seen = new Set<string>();
  const points: GrowthPoint[] = [{ month: start, t: 0, total: 0, label: `Started at ${education[0]!.institution}`, added: [] }];
  for (const e of events) {
    const added = e.stack.flatMap((s) => s.split(' / ')).filter((s) => !seen.has(s));
    added.forEach((s) => seen.add(s));
    const last = points.at(-1)!;
    if (last.month === e.month) {
      last.total = seen.size;
      last.label += ` + ${e.label}`;
      last.added.push(...added);
    } else {
      points.push({ month: e.month, t: monthsBetween(start, e.month), total: seen.size, label: e.label, added });
    }
  }
  return points;
}
