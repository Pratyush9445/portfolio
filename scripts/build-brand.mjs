/**
 * Regenerates the favicon set and the social banner in public/ from the monogram.
 * Needs Chrome or Chromium: set CHROME_PATH if it is not at the default location.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const mark = (width) => `<path fill="none" stroke="#fff" stroke-width="${width}" d="M8 44V5h20a13 13 0 0 1 0 26H17M17 44V14h11a4 4 0 0 1 0 8H17"/>`;
const tile = (size, pad, width, radius) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${-pad} ${-pad} ${48 + pad * 2} ${48 + pad * 2}"><rect x="${-pad}" y="${-pad}" width="100%" height="100%" rx="${radius}" fill="#000"/><g transform="translate(-0.5 -0.5)">${mark(width)}</g></svg>`;

mkdirSync('public', { recursive: true });
writeFileSync('public/favicon.svg', tile(64, 10, 4, 12));
writeFileSync('public/monogram.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><style>path{stroke:#000}@media(prefers-color-scheme:dark){path{stroke:#fff}}</style>${mark(3.25).replace('stroke="#fff" ', '')}</svg>`);
const png = (size, pad, width, radius = 0) => sharp(Buffer.from(tile(size * 2, pad, width, radius))).resize(size, size).png().toBuffer();
writeFileSync('public/apple-touch-icon.png', await png(180, 16, 3.5));
writeFileSync('public/icon-192.png', await png(192, 16, 3.5));
writeFileSync('public/icon-512.png', await png(512, 16, 3));

// An .ico file may hold a PNG: 6-byte header, 16-byte entry, then the image.
const ico = await png(32, 8, 5, 12);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head[6] = 32; head[7] = 32;
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
head.writeUInt32LE(ico.length, 14); head.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([head, ico]));

writeFileSync('public/site.webmanifest', JSON.stringify({
  name: 'Pratyush Purwar', short_name: 'Pratyush', start_url: '/', display: 'browser', background_color: '#000000', theme_color: '#000000',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
}, null, 2) + '\n');

const font = readFileSync('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2').toString('base64');
const hairline = readFileSync('node_modules/@lucasmarkes/hairline/dist/index.js', 'utf8');
const html = `<!doctype html><html data-theme="dark"><style>
@font-face{font-family:Geist;src:url(data:font/woff2;base64,${font});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#000;color:#fff;font-family:Geist;overflow:hidden;position:relative;
--hairline-plate:#000;--hairline-hi:#fafafa;--hairline-edge:#a1a1aa;--hairline-mid:#52525b;--hairline-lo:#27272a}
.grid{position:absolute;inset:0;background:linear-gradient(90deg,#1c1c1c 1px,transparent 1px) 27px 0/44px 44px,linear-gradient(#1c1c1c 1px,transparent 1px) 0 27px/44px 44px;mask:radial-gradient(70% 90% at 78% 45%,#000,transparent)}
#f{position:absolute;right:20px;top:70px;width:560px}
h1{position:absolute;left:64px;top:158px;font-size:112px;line-height:.97;letter-spacing:-.055em;font-weight:500}
svg.m{position:absolute;left:64px;top:56px}
p{position:absolute;left:64px;bottom:56px;font-size:28px;letter-spacing:-.02em}p span{color:#a1a1aa}
</style><body><div class="grid"></div><div id="f"></div>
<svg class="m" width="56" height="56" viewBox="6 3 38 43">${mark(3)}</svg>
<h1>I build.<br>I automate.<br>I scale.</h1><p>Pratyush Purwar <span>&nbsp;Software Engineer</span></p>
<script type="module">const m=await import(URL.createObjectURL(new Blob([${JSON.stringify(hairline).replace(/</g, '\\u003c')}],{type:'text/javascript'})));
m.terrain(document.getElementById('f'),{intensity:.9});await document.fonts.ready;document.body.dataset.ready=1</script></body></html>`;

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
await page.setContent(html);
await page.waitForSelector('body[data-ready]');
const box = await (await page.$('#f')).boundingBox();
await page.mouse.move(box.x + box.width * 0.55, box.y + box.height * 0.45, { steps: 8 });
await new Promise((r) => setTimeout(r, 900));
writeFileSync('public/og.png', await sharp(await page.screenshot({ type: 'png' })).png({ palette: true, quality: 90 }).toBuffer());
await browser.close();
console.log('brand assets written to public/');
