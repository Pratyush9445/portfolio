import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';
import { posts } from 'virtual:posts';
import { projects } from './data/projects';

export { headTags } from './utils/seo';

export const routes = [
  '/',
  '/projects',
  ...projects.map((p) => `/projects/${p.slug}`),
  '/blog',
  ...posts.map((p) => `/blog/${p.slug}`),
  '/resume',
];

/** Renders one route to HTML, waiting for its lazy chunks. */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    // Keep every section in document order instead of streaming large ones in later.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
