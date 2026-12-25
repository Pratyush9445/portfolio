/** Prints the built /resume page to public/pratyush-purwar-resume.pdf. Run `npm run build` first. */
import { copyFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { serve } from './static-server.mjs';

const out = 'public/pratyush-purwar-resume.pdf';
const server = await serve(4199);
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.goto('http://localhost:4199/resume', { waitUntil: 'networkidle0' });
await page.pdf({ path: out, format: 'A4', preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();
server.close();
copyFileSync(out, 'dist/pratyush-purwar-resume.pdf');
console.log(`wrote ${out}`);
