import mdx from '@mdx-js/rollup';
import rehypeShiki from '@shikijs/rehype';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import rehypeSlug from 'rehype-slug';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import { defineConfig, loadEnv } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { purgeAstryx } from './vite.purge.ts';
import { blogIndex, publishedContent } from './vite.content.ts';

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const isPreview = mode === 'singlefile';

  return {
    plugins: [
      publishedContent(env.VITE_SHOW_DRAFTS === 'true' || Boolean(process.env.VITEST)),
      blogIndex(),
      {
        enforce: 'pre',
        ...mdx({
          providerImportSource: undefined,
          remarkPlugins: [remarkFrontmatter, remarkGfm],
          rehypePlugins: [rehypeSlug, [rehypeShiki, { themes: { light: 'github-light-high-contrast', dark: 'vesper' }, defaultColor: false }]],
        }),
      },
      react(),
      tailwindcss(),
      ...(isSsrBuild ? [] : [purgeAstryx()]),
      ...(isPreview ? [viteSingleFile()] : []),
    ],
    define: { __SINGLE_FILE__: JSON.stringify(isPreview) },
    ssr: { noExternal: true },
    build: {
      outDir: isPreview ? 'preview' : isSsrBuild ? 'dist-ssr' : 'dist',
      target: 'baseline-widely-available',
      manifest: !isSsrBuild && !isPreview,
      chunkSizeWarningLimit: 600,
    },
  };
});
