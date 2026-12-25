/**
 * Opens every built page in Chrome and checks accessibility (axe), horizontal overflow,
 * console errors, internal links, page titles, share images and leaked drafts. Run `npm run build` first.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import puppeteer from 'puppeteer-core';
import { serve } from './static-server.mjs';

const ORIGIN = 'http://localhost:4198';
const SIZES = [[320, 640], [390, 844], [768, 1024], [1366, 768], [2560, 1080]];
const failures = [];
const fail = (where, what) => failures.push(`${where}: ${what}`);

const files = readdirSync('dist', { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name));

// Drafts must not appear anywhere in the public output.
const drafts = ['Umesa', 'Software Development Engineer Intern', 'Hackathon name', 'Networking and Security'];
for (const file of files.filter((f) => /\.(js|html|xml|txt)$/.test(f))) {
  const text = readFileSync(file, 'utf8');
  for (const d of drafts) if (text.includes(d)) fail(file, `contains draft text "${d}"`);
}

const pages = files.filter((f) => f.endsWith('.html')).map((f) => relative('dist', f).replace(/\\/g, '/'));
const routes = pages.map((p) => (p === '404.html' ? '/this-page-does-not-exist' : `/${p.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')}`));

for (const page of pages) {
  const html = readFileSync(join('dist', page), 'utf8');
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const path = join('dist', decodeURIComponent(href));
    if (href !== '/' && !existsSync(path) && !existsSync(`${path}.html`) && !existsSync(join(path, 'index.html'))) fail(page, `broken link ${href}`);
  }
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) if (!ids.has(id)) fail(page, `broken anchor #${id}`);
}

// Every page needs its own title, description and share image.
const seen = new Map();
for (const page of pages.filter((p) => p !== '404.html')) {
  const html = readFileSync(join('dist', page), 'utf8');
  const image = html.match(/property="og:image" content="https?:\/\/[^/]+([^"]+)"/)?.[1];
  if (!image || !existsSync(join('dist', image))) fail(page, `share image ${image} does not exist`);
  else if (image === '/og.png' && page !== 'index.html') fail(page, 'has no share image of its own. Run npm run previews');
  for (const [name, pattern] of [['title', /<title>([^<]+)/], ['description', /name="description" content="([^"]+)"/]]) {
    const value = html.match(pattern)?.[1];
    if (!value) fail(page, `has no ${name}`);
    else if (seen.has(value)) fail(page, `shares its ${name} with ${seen.get(value)}`);
    else seen.set(value, page);
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { fail(page, 'has invalid structured data'); }
  }
}

const axe = readFileSync(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const server = await serve(4198);
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });

const widest = () => {
  const w = document.documentElement.clientWidth;
  const clipped = (e) => { for (let p = e.parentElement; p; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible') return true; return false; };
  const el = [...document.querySelectorAll('body *')].find((e) => e.getBoundingClientRect().right > w + 1 && !clipped(e));
  return el ? `${el.tagName.toLowerCase()}.${el.getAttribute('class')?.slice(0, 80)}` : 'unknown element';
};

async function check(route, theme) {
  // Own context: localStorage would otherwise leak the theme between parallel pages.
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const where = `${route} (${theme})`;
  page.on('pageerror', (e) => fail(where, `error ${e}`));
  page.on('console', (m) => {
    // The 404 document itself and blocked or limited GitHub calls are expected.
    if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) fail(where, `console ${m.text().slice(0, 200)}`);
  });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.evaluateOnNewDocument((t) => localStorage.setItem('theme', t), theme);
  await page.setViewport({ width: 1366, height: 768 });
  await page.goto(ORIGIN + route, { waitUntil: 'load' });
  // Scroll through once, so every lazy section mounts.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    await new Promise((r) => setTimeout(r, 600));
  });
  if (await page.$('[aria-busy="true"].min-h-screen')) fail(where, 'a section never loaded');
  if (theme === 'dark') {
    for (const [width, height] of SIZES) {
      await page.setViewport({ width, height });
      await new Promise((r) => setTimeout(r, 300));
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 0) fail(where, `overflows by ${over}px at ${width}px: ${await page.evaluate(widest)}`);
    }
  }
  await page.evaluate(axe);
  const { violations } = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }));
  for (const v of violations) fail(where, `axe ${v.id} (${v.impact}) x${v.nodes.length}: ${v.nodes[0].target.join(' ')} ${v.nodes[0].any[0]?.message ?? ''}`);
  await context.close();
}

const jobs = routes.flatMap((r) => ['dark', 'light'].map((t) => [r, t]));
await Promise.all(Array.from({ length: 3 }, async () => {
  for (let job = jobs.shift(); job; job = jobs.shift()) await check(...job).catch((e) => fail(job[0], String(e)));
}));
await browser.close();
server.close();

if (failures.length) {
  console.error([...new Set(failures)].join('\n'));
  console.error(`\n${failures.length} problems`);
  process.exit(1);
}
console.log(`${routes.length} pages passed in both themes`);
