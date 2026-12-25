import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { runnerImport, type Plugin } from 'vite';

const ROOT = import.meta.dirname;
const DATA_FILES = ['experience', 'projects', 'certifications', 'education', 'achievements'];
const BLOG_DIR = join(ROOT, 'src/content/blog');

/**
 * Evaluates the data files at build time and drops every entry marked
 * `published: false`, so drafts never appear in the public JavaScript.
 */
export function publishedContent(showDrafts: boolean): Plugin {
  const files = new Map(DATA_FILES.map((name) => [resolve(ROOT, `src/data/${name}.ts`), name]));
  return {
    name: 'published-content',
    enforce: 'pre',
    async load(id) {
      const file = id.split('?')[0]!;
      if (showDrafts || !files.has(file)) return null;
      this.addWatchFile(file);
      const { module } = await runnerImport<Record<string, unknown>>(file, { configFile: false, logLevel: 'error' });
      return Object.entries(module)
        .filter(([key]) => key !== 'default')
        .map(([key, value]) => {
          const kept = Array.isArray(value) ? value.filter((v) => v?.published !== false) : value;
          return `export const ${key} = ${JSON.stringify(kept)};`;
        })
        .join('\n');
    },
  };
}

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  featured: boolean;
  minutes: number;
  headings: { id: string; text: string; depth: number }[];
  /** Lowercase body text for search. */
  text: string;
}

const slugify = (s: string) => s.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s/g, '-');

export function readPosts(): PostMeta[] {
  return readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const raw = readFileSync(join(BLOG_DIR, file), 'utf8');
      const [, front = '', body = ''] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
      const data = Object.fromEntries(
        front.split('\n').map((l) => l.match(/^(\w+):\s*(.*)$/)).filter((m) => m !== null).map((m) => [m[1]!, m[2]!.replace(/^['"]|['"]$/g, '')]),
      );
      const prose = body.replace(/```[\s\S]*?```/g, ' ');
      const words = body.split(/\s+/).filter(Boolean).length;
      return {
        published: data.published !== 'false',
        slug: file.replace(/\.mdx$/, ''),
        title: data.title ?? file,
        description: data.description ?? '',
        category: data.category ?? 'Software Engineering',
        date: data.date ?? '',
        featured: data.featured === 'true',
        minutes: Math.max(1, Math.round(words / 200)),
        headings: [...prose.matchAll(/^(##|###) (.+)$/gm)].map((m) => ({ depth: m[1]!.length, text: m[2]!.replace(/`/g, ''), id: slugify(m[2]!) })),
        text: prose.replace(/[#*`_>[\]()|-]/g, ' ').replace(/\s+/g, ' ').toLowerCase(),
      };
    })
    .filter((p) => p.published)
    .map(({ published: _published, ...post }) => post)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

/** `virtual:posts` holds article metadata, so lists and search load no article bodies. */
export function blogIndex(): Plugin {
  const id = 'virtual:posts';
  return {
    name: 'blog-index',
    resolveId: (source) => (source === id ? `\0${id}` : null),
    load(source) {
      if (source !== `\0${id}`) return null;
      return `export const posts = ${JSON.stringify(readPosts())};`;
    },
    handleHotUpdate({ file, server }) {
      if (!file.startsWith(BLOG_DIR)) return;
      const mod = server.moduleGraph.getModuleById(`\0${id}`);
      if (mod) server.moduleGraph.invalidateModule(mod);
    },
  };
}
