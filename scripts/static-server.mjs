/** Serves dist/ the way Vercel does: clean URLs, compression and a real 404 page. */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { createBrotliCompress, constants } from 'node:zlib';

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json' };
const isFile = (p) => existsSync(p) && statSync(p).isFile();

export function serve(port = 4173, root = 'dist') {
  const server = createServer((req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname)).replace(/^(\.\.[/\\])+/, '');
    const target = [join(root, path), join(root, `${path}.html`), join(root, path, 'index.html')].find(isFile);
    const file = target ?? join(root, '404.html');
    const type = types[extname(file)] ?? 'application/octet-stream';
    const headers = { 'Content-Type': type, 'Cache-Control': path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate', Vary: 'Accept-Encoding' };
    const compress = /text|javascript|json|xml|svg/.test(type) && /\bbr\b/.test(req.headers['accept-encoding'] ?? '');
    res.writeHead(target ? 200 : 404, compress ? { ...headers, 'Content-Encoding': 'br' } : headers);
    const stream = createReadStream(file);
    if (compress) stream.pipe(createBrotliCompress({ params: { [constants.BROTLI_PARAM_QUALITY]: 5 } })).pipe(res);
    else stream.pipe(res);
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}

if (process.argv[1]?.endsWith('static-server.mjs')) {
  const port = Number(process.env.PORT ?? 4173);
  await serve(port);
  console.log(`http://localhost:${port}`);
}
