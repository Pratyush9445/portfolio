/**
 * Runs after `vite build`. Renders every route to static HTML, then writes the
 * sitemap and robots.txt. The output in dist/ needs no server.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = 'dist';
const { render, headTags, routes } = await import(pathToFileURL(join('dist-ssr', 'entry-server.js')).href);
let template = readFileSync(join(dist, 'index.html'), 'utf8');

// The purge step changes the CSS after Vite names it, so name it again from its real content.
const assets = readdirSync(join(dist, 'assets'));
for (const file of assets.filter((f) => f.endsWith('.css'))) {
  const css = readFileSync(join(dist, 'assets', file));
  const hash = createHash('sha256').update(css).digest('hex').slice(0, 8);
  const renamed = file.replace(/-[\w-]{8}\.css$/, `-${hash}.css`);
  if (renamed === file) continue;
  renameSync(join(dist, 'assets', file), join(dist, 'assets', renamed));
  template = template.replaceAll(file, renamed);
  for (const js of assets.filter((f) => f.endsWith('.js'))) {
    const path = join(dist, 'assets', js);
    const code = readFileSync(path, 'utf8');
    if (code.includes(file)) writeFileSync(path, code.replaceAll(file, renamed));
  }
}

const fonts = assets.filter((f) => /^geist(-mono)?-latin-wght-normal/.test(f));
if (fonts.length !== 2) throw new Error(`Expected two Latin font files, found ${fonts.length}`);
const preload = fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join('\n    ');

// The loader belongs to the home page only.
const withoutLoader = template.replace(/<div class="loader"[\s\S]*?<\/svg>\s*<\/div>/, '');

const missing = new Set();

async function write(route, file) {
  const html = await render(route);
  // Functions as replacements: a "$&" in the markup must stay as written.
  const page = (route === '/' ? template : withoutLoader)
    .replace('<!--seo-->', () => `${preload}\n    ${headTags(route)}`)
    .replace('<!--app-->', () => html)
    // A page without its own preview image shares the main banner.
    .replace(/\/og\/[\w-]+\.png/g, (image) => {
      if (existsSync(join(dist, image))) return image;
      missing.add(image);
      return '/og.png';
    });
  const path = join(dist, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, page);
}

for (const route of routes) await write(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
await write('/404', '404.html');

const site = headTags('/').match(/rel="canonical" href="([^"]+?)\/?"/)[1];
// Only articles have a real date. A made-up lastmod teaches crawlers to ignore the field.
const urls = routes.map((r) => {
  const tags = headTags(r);
  const date = tags.match(/article:published_time" content="([^"]+)"/)?.[1];
  const image = tags.match(/og:image" content="([^"]+)"/)[1];
  const shown = existsSync(join(dist, image.slice(site.length))) ? image : `${site}/og.png`;
  return `  <url><loc>${site}${r === '/' ? '/' : r}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}<image:image><image:loc>${shown}</image:loc></image:image></url>`;
}).join('\n');
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

rmSync(join(dist, '.vite'), { recursive: true, force: true });
rmSync('dist-ssr', { recursive: true, force: true });
if (missing.size) console.warn(`No preview image yet, using the main banner: ${[...missing].join(', ')}. Run npm run previews.`);
console.log(`prerendered ${routes.length} routes and ${basename('404.html')}`);
