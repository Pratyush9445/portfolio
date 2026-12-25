declare const __SINGLE_FILE__: boolean;
declare module 'virtual:posts' {
  export const posts: import('../vite.content').PostMeta[];
}
declare module '*.mdx' {
  const Component: import('react').ComponentType<{ components?: Record<string, unknown> }>;
  export default Component;
}
