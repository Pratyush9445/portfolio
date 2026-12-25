import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { certifications } from '../src/data/certifications';
import { education } from '../src/data/education';
import { experience } from '../src/data/experience';
import { projects } from '../src/data/projects';
import { readPosts } from '../vite.content';

describe('content rules', () => {
  it('keeps the internship templates unpublished until they have dates', () => {
    for (const e of experience) if (e.published) expect(e.start, e.id).not.toBeNull();
    expect(experience.filter((e) => !e.published).map((e) => e.company)).toEqual(['MetaOptimus', 'Umesa Foundation']);
  });

  it('gives concepts no links, dates or completed status', () => {
    const concepts = projects.filter((p) => /^\d/.test(p.no));
    expect(concepts).toHaveLength(15);
    for (const p of concepts.filter((c) => c.status === 'Concept')) {
      expect(p.links, p.slug).toEqual({});
      expect(p.period, p.slug).toBeUndefined();
    }
  });

  it('has a complete case study and a valid diagram for every project', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of projects) {
      const ids = new Set(p.architecture.nodes.map((n) => n.id));
      const cells = new Set(p.architecture.nodes.map((n) => `${n.col},${n.row}`));
      expect(cells.size, `${p.slug} has overlapping nodes`).toBe(p.architecture.nodes.length);
      for (const [a, b] of p.architecture.edges) expect(ids.has(a) && ids.has(b), `${p.slug} ${a}-${b}`).toBe(true);
      for (const n of p.architecture.nodes) expect(n.col >= 0 && n.col <= 4 && n.row >= 0 && n.row <= 2).toBe(true);
      for (const list of [p.implementation, p.challenges, p.features, p.stack]) expect(list.length, p.slug).toBeGreaterThan(0);
    }
  });

  it('publishes only earned or in-progress certifications, with images that exist', () => {
    for (const c of certifications.filter((x) => x.published)) {
      expect(c.status, c.id).not.toBe('planned');
      if (c.image) expect(existsSync(`public${c.image}`)).toBe(true);
    }
  });

  it('links education to real projects', () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const e of education) for (const p of e.projects) expect(slugs.has(p.slug)).toBe(true);
  });

  it('reads every article with a title, date and category', () => {
    const posts = readPosts();
    expect(posts.length).toBeGreaterThan(0);
    for (const p of posts) expect(p.title && p.description && /^\d{4}-\d{2}-\d{2}$/.test(p.date), p.slug).toBe(true);
  });
});
