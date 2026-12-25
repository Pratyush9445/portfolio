import postcss, { type AtRule } from 'postcss';
import type { Plugin } from 'vite';

/**
 * Astryx ships one stylesheet for all of its components. StyleX class names are literal
 * strings in the component code, so a rule whose class appears in no output chunk
 * cannot apply. This removes those rules from the `astryx-base` layer only.
 */
export function purgeAstryx(): Plugin {
  return {
    name: 'purge-astryx',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const used = new Set<string>();
      for (const file of Object.values(bundle)) {
        if (file.type === 'chunk') for (const [token] of file.code.matchAll(/\bx[a-z0-9]{4,}\b/g)) used.add(token);
      }
      for (const file of Object.values(bundle)) {
        if (file.type !== 'asset' || !file.fileName.endsWith('.css')) continue;
        const root = postcss.parse(String(file.source));
        const inBase = (node: AtRule) => node.name === 'layer' && node.params.startsWith('astryx-base');
        root.walkAtRules((layer) => {
          if (!inBase(layer) || !layer.nodes) return;
          layer.walkRules((rule) => {
            const kept = rule.selectors.filter((selector) => {
              const classes = [...selector.matchAll(/\.(x[a-z0-9]{4,})/g)].map((m) => m[1]!);
              return classes.every((c) => used.has(c));
            });
            if (kept.length === 0) rule.remove();
            else if (kept.length < rule.selectors.length) rule.selectors = kept;
          });
          layer.walkAtRules((at) => { if (at.nodes?.length === 0) at.remove(); });
        });
        file.source = root.toString();
      }
    },
  };
}
