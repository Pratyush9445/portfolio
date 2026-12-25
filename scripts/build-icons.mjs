/** Builds public/icons/tech.svg from the Simple Icons slugs used in src/data/skills.ts. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import * as si from 'simple-icons';

const source = readFileSync('src/data/skills.ts', 'utf8');
const bySlug = new Map(Object.values(si).filter((i) => i?.slug).map((i) => [i.slug, i]));
const used = [...new Set([...source.matchAll(/'([a-z0-9]+)'/g)].map((m) => m[1]).filter((s) => bySlug.has(s)))].sort();
const wanted = [...source.matchAll(/[PAL]\('[^']+', '([^']+)'/g)].map((m) => m[1]);
const missing = wanted.filter((s) => !bySlug.has(s));
if (missing.length) { console.error('Unknown Simple Icons slugs:', missing.join(', ')); process.exit(1); }

const symbols = used.map((s) => `<symbol id="${s}" viewBox="0 0 24 24"><path d="${bySlug.get(s).path}"/></symbol>`).join('');
mkdirSync('public/icons', { recursive: true });
writeFileSync('public/icons/tech.svg', `<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>\n`);
console.log(`icons: ${used.length} symbols`);
