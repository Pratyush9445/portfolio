/**
 * Draws the image that chat apps and social networks show for each shared page, into public/og/.
 * Run it after adding or renaming a project or an article: `npm run previews`.
 * Needs Chrome or Chromium: set CHROME_PATH if it is not at the default location.
 */
import { mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { runnerImport } from 'vite';

const load = async (file) => (await runnerImport(resolve(file), { configFile: false, logLevel: 'error' })).module;
const { projects } = await load('src/data/projects.ts');
const { readPosts } = await load('vite.content.ts');
const host = readFileSync('src/config/siteConfig.ts', 'utf8').match(/url: 'https?:\/\/([^']+)'/)[1];

const articleFigures = { 'Data Engineering': 'sieve', 'System Design': 'relay', 'AI/ML': 'loupe', DevOps: 'exploded', 'Software Engineering': 'plot', 'Cloud Computing': 'terrain', Python: 'terminal', 'Career Development': 'settle' };

const cards = [
  { file: 'projects', title: 'Projects and design studies', kind: 'Portfolio', figure: 'hub' },
  { file: 'blog', title: 'Notes on data, systems and AI', kind: 'Writing', figure: 'keyboard' },
  { file: 'resume', title: 'Resume', kind: 'Software Engineer', figure: 'stack' },
  ...projects.filter((p) => p.published).map((p) => ({ file: `projects-${p.slug}`, title: p.title, kind: p.status === 'Concept' ? 'Design study' : 'Project', figure: p.figure, detail: p.stack.slice(0, 4).join(', ') })),
  ...readPosts().map((p) => ({ file: `blog-${p.slug}`, title: p.title, kind: 'Article', figure: articleFigures[p.category] ?? 'terminal', detail: p.category })),
];

const font = readFileSync('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2').toString('base64');
const hairline = readFileSync('node_modules/@lucasmarkes/hairline/dist/index.js', 'utf8');
const html = `<!doctype html><html data-theme="dark"><style>
@font-face{font-family:Geist;src:url(data:font/woff2;base64,${font});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#000;color:#fff;font-family:Geist;overflow:hidden;position:relative;
--hairline-plate:#000;--hairline-hi:#fafafa;--hairline-edge:#a1a1aa;--hairline-mid:#71717a;--hairline-lo:#3f3f46}
.grid{position:absolute;inset:0;background:linear-gradient(90deg,#1c1c1c 1px,transparent 1px) 27px 0/44px 44px,linear-gradient(#1c1c1c 1px,transparent 1px) 0 27px/44px 44px;mask:radial-gradient(60% 90% at 82% 45%,#000,transparent)}
#f{position:absolute;right:36px;top:112px;width:440px}
main{position:absolute;left:64px;top:150px;width:660px;height:330px;display:flex;flex-direction:column;justify-content:center}
h1{line-height:1;letter-spacing:-.05em;font-weight:500;text-wrap:balance}
#d{margin-top:26px;font-size:27px;letter-spacing:-.015em;color:#a1a1aa}
svg.m{position:absolute;left:64px;top:56px}
#k{position:absolute;right:64px;top:66px;font-size:26px;letter-spacing:-.015em;color:#a1a1aa}
footer{position:absolute;left:64px;right:64px;bottom:52px;font-size:28px;letter-spacing:-.02em;display:flex;justify-content:space-between}footer span{color:#a1a1aa}
</style><body><div class="grid"></div><div id="f"></div>
<svg class="m" width="56" height="56" viewBox="6 3 38 43"><path fill="none" stroke="#fff" stroke-width="3" d="M8 44V5h20a13 13 0 0 1 0 26H17M17 44V14h11a4 4 0 0 1 0 8H17"/></svg>
<p id="k"></p><main><h1></h1><p id="d"></p></main><footer>Pratyush Purwar<span>${host}</span></footer>
<script type="module">const m=await import(URL.createObjectURL(new Blob([${JSON.stringify(hairline).replace(/</g, '\\u003c')}],{type:'text/javascript'})));
let fig;window.draw=(c)=>{fig?.destroy();document.querySelector('#f').innerHTML='';fig=m[c.figure](document.querySelector('#f'),{intensity:.8});
document.querySelector('#k').textContent=c.kind;document.querySelector('#d').textContent=c.detail??'';
const h=document.querySelector('h1');h.textContent=c.title;let s=92;do{h.style.fontSize=s+'px';s-=2}while(s>48&&(h.scrollWidth>660||h.offsetHeight>270))};
await document.fonts.ready;document.body.dataset.ready=1</script></body></html>`;

mkdirSync('public/og', { recursive: true });
const wanted = new Set(cards.map((c) => `${c.file}.png`));
for (const old of readdirSync('public/og')) if (!wanted.has(old)) unlinkSync(`public/og/${old}`);

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
await page.setContent(html);
await page.waitForSelector('body[data-ready]');
for (const card of cards) {
  await page.evaluate((c) => window.draw(c), card);
  const box = await (await page.$('#f')).boundingBox();
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.45, { steps: 6 });
  await new Promise((r) => setTimeout(r, 700));
  writeFileSync(`public/og/${card.file}.png`, await sharp(await page.screenshot({ type: 'png' })).png({ palette: true, quality: 90 }).toBuffer());
  await page.mouse.move(2, 2);
}
await browser.close();
console.log(`wrote ${cards.length} preview images to public/og/`);
