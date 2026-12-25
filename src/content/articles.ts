import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

type MdxComponent = ComponentType<{ components?: Record<string, unknown> }>;
const modules = import.meta.glob<{ default: MdxComponent }>('./blog/*.mdx');

/** One lazy component per article, so a reader downloads only the one they open. */
export const articles: Record<string, LazyExoticComponent<MdxComponent>> = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path.replace('./blog/', '').replace('.mdx', ''), lazy(load)]),
);
