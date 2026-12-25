import { posts } from 'virtual:posts';
import { siteConfig } from '../config/siteConfig';
import { education } from '../data/education';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';
import { socialLinks } from '../data/socialLinks';

export interface PageMeta { title: string; description: string; canonical: string; type: 'website' | 'profile' | 'article'; noindex?: boolean; image: { path: string; alt: string }; article?: { published: string; section: string }; jsonLd: object[] }

const personId = `${siteConfig.url}/#person`;

const person = () => ({
  '@type': 'Person',
  '@id': personId,
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: profile.role,
  description: siteConfig.description,
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  affiliation: { '@type': 'CollegeOrUniversity', name: education[0]!.institution, address: education[0]!.location },
  // Skills still being learned are left out on purpose.
  knowsAbout: skillGroups.flatMap((g) => g.skills).filter((s) => s.level !== 'learning').map((s) => s.name),
  sameAs: socialLinks.filter((l) => l.id !== 'email').map((l) => l.href),
});

const crumbs = (...items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: siteConfig.url + path })),
});

export function pageMeta(rawPath: string): PageMeta {
  const path = rawPath.replace(/\/+$/, '') || '/';
  const base = {
    canonical: siteConfig.url + (path === '/' ? '/' : path),
    type: 'website' as const,
    image: { path: siteConfig.ogImage, alt: `${siteConfig.name}. I build. I automate. I scale.` },
  };
  /** Drawn by `npm run previews`. The build falls back to the main banner when a file is missing. */
  const preview = (name: string, alt: string) => ({ path: `/og/${name}.png`, alt });
  const title = (t: string) => `${t} | ${siteConfig.name}`;

  if (path === '/') {
    return {
      ...base, type: 'profile', title: siteConfig.title, description: siteConfig.description,
      jsonLd: [
        { '@type': 'WebSite', '@id': `${siteConfig.url}/#website`, name: siteConfig.name, url: siteConfig.url, inLanguage: 'en', publisher: { '@id': personId } },
        { '@type': 'ProfilePage', '@id': `${siteConfig.url}/#profile`, url: base.canonical, name: siteConfig.title, inLanguage: 'en', isPartOf: { '@id': `${siteConfig.url}/#website` }, mainEntity: person() },
      ],
    };
  }
  if (path === '/projects') return { ...base, title: title('Projects and design studies'), description: `Projects by ${siteConfig.name}, with interactive architecture diagrams: backend, data engineering, DevOps and AI.`, image: preview('projects', `Projects by ${siteConfig.name}`), jsonLd: [crumbs(['Home', '/'], ['Projects', path])] };
  if (path === '/blog') return { ...base, title: title('Writing'), description: 'Short engineering articles on data pipelines, containers, databases, system design and explainable AI.', image: preview('blog', `Writing by ${siteConfig.name}`), jsonLd: [crumbs(['Home', '/'], ['Writing', path])] };
  if (path === '/resume') return { ...base, title: title('Resume'), description: `Resume of ${siteConfig.name}, ${profile.role} in ${profile.location}: experience, projects, skills, education and certifications, with a PDF to download.`, image: preview('resume', `Resume of ${siteConfig.name}`), jsonLd: [crumbs(['Home', '/'], ['Resume', path])] };

  const project = projects.find((p) => path === `/projects/${p.slug}`);
  if (project) {
    const isConcept = project.status === 'Concept';
    const image = preview(`projects-${project.slug}`, `${project.title}, ${isConcept ? 'a design study' : 'a project'} by ${siteConfig.name}`);
    return {
      ...base, title: title(`${project.title}${isConcept ? ': design study' : ''}`), description: project.summary, image,
      jsonLd: [
        // The status stays visible to machines too, so a concept is never presented as shipped work.
        { '@type': 'CreativeWork', '@id': `${base.canonical}#work`, name: project.title, description: project.summary, url: base.canonical, image: siteConfig.url + image.path, creativeWorkStatus: project.status, keywords: project.stack.join(', '), inLanguage: 'en', creator: { '@type': 'Person', '@id': personId, name: siteConfig.name, url: siteConfig.url }, ...(project.links.live ? { sameAs: project.links.live } : {}) },
        crumbs(['Home', '/'], ['Projects', '/projects'], [project.title, path]),
      ],
    };
  }

  const post = posts.find((p) => path === `/blog/${p.slug}`);
  if (post) {
    const image = preview(`blog-${post.slug}`, `${post.title}, an article by ${siteConfig.name}`);
    return {
      ...base, type: 'article', title: title(post.title), description: post.description, image, article: { published: post.date, section: post.category },
      jsonLd: [
        { '@type': 'BlogPosting', headline: post.title, description: post.description, datePublished: post.date, dateModified: post.date, articleSection: post.category, image: siteConfig.url + image.path, inLanguage: 'en', wordCount: post.text.split(' ').length, mainEntityOfPage: base.canonical, author: { '@type': 'Person', '@id': personId, name: siteConfig.name, url: siteConfig.url } },
        crumbs(['Home', '/'], ['Writing', '/blog'], [post.title, path]),
      ],
    };
  }
  return { ...base, title: title('Page not found'), description: siteConfig.description, noindex: true, jsonLd: [] };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Head markup for the prerendered HTML. */
export function headTags(path: string): string {
  const p = pageMeta(path);
  const image = siteConfig.url + p.image.path;
  const verification = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION as string | undefined;
  const meta = (attr: 'name' | 'property', key: string, value: string) => `<meta ${attr}="${key}" content="${esc(value)}" />`;
  return [
    `<title>${esc(p.title)}</title>`,
    meta('name', 'description', p.description),
    ...(p.noindex ? [meta('name', 'robots', 'noindex')] : [`<link rel="canonical" href="${p.canonical}" />`, meta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1')]),
    meta('name', 'author', siteConfig.name),
    meta('property', 'og:site_name', siteConfig.name),
    meta('property', 'og:locale', siteConfig.locale),
    meta('property', 'og:type', p.type),
    meta('property', 'og:title', p.title),
    meta('property', 'og:description', p.description),
    ...(p.noindex ? [] : [meta('property', 'og:url', p.canonical)]),
    ...(p.type === 'profile' ? [meta('property', 'profile:first_name', siteConfig.name.split(' ')[0]!), meta('property', 'profile:last_name', siteConfig.name.split(' ').at(-1)!)] : []),
    ...(p.article ? [meta('property', 'article:published_time', p.article.published), meta('property', 'article:section', p.article.section), meta('property', 'article:author', siteConfig.url)] : []),
    meta('property', 'og:image', image),
    meta('property', 'og:image:type', 'image/png'),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', p.image.alt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', p.title),
    meta('name', 'twitter:description', p.description),
    meta('name', 'twitter:image', image),
    meta('name', 'twitter:image:alt', p.image.alt),
    ...(verification ? [meta('name', 'google-site-verification', verification)] : []),
    ...(p.jsonLd.length ? [`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': p.jsonLd }).replace(/</g, '\\u003c')}</script>`] : []),
  ].join('\n    ');
}
