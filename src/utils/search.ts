import type { PostMeta } from '../../vite.content';

/** Every word must appear. Title matches rank above body matches. */
export function searchPosts(posts: PostMeta[], query: string, category = 'All'): PostMeta[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return posts
    .filter((p) => category === 'All' || p.category === category)
    .map((post) => {
      const head = `${post.title} ${post.category} ${post.description}`.toLowerCase();
      const matches = words.every((w) => head.includes(w) || post.text.includes(w));
      return { post, matches, rank: words.filter((w) => post.title.toLowerCase().includes(w)).length };
    })
    .filter((r) => r.matches)
    .sort((a, b) => b.rank - a.rank)
    .map((r) => r.post);
}

/** Same category first, then the most recent. */
export function relatedPosts(posts: PostMeta[], current: PostMeta, limit = 2): PostMeta[] {
  return posts
    .filter((p) => p.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.date.localeCompare(a.date))
    .slice(0, limit);
}
