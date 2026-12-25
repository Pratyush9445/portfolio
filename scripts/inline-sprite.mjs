/** Puts the icon sprite inside preview/index.html, so the offline preview is one file. */
import { readFileSync, writeFileSync } from 'node:fs';

const file = 'preview/index.html';
const sprite = readFileSync('public/icons/tech.svg', 'utf8').replace(/<\?xml[^>]*>/, '').replace('<svg', '<svg style="display:none" aria-hidden="true"');
const html = readFileSync(file, 'utf8');
// A function replacement keeps "$" sequences in the bundle intact.
writeFileSync(file, html.replace(/<div id="root">/, () => `${sprite}<div id="root">`));
console.log(`wrote ${file}`);
