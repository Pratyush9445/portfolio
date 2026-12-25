import type { PostMeta } from '../../vite.content';
import { spotlight } from '../hooks/useSpotlight';
import { SmartLink } from './ui/SmartLink';

export function PostCard({ post, level }: { post: PostMeta; level: 2 | 3 }) {
  const Heading = `h${level}` as 'h2' | 'h3';
  return (
    <article className="cell spot group flex min-h-[260px] flex-col justify-between gap-10 cell-pad" data-reveal {...spotlight}>
      <p className="dim flex justify-between gap-3 text-sm"><span>{post.category}</span><span className="flex-none">{post.minutes} min read</span></p>
      <div>
        <Heading className="text-[1.45rem] leading-[1.18] tracking-[-0.03em]">
          <SmartLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[6px]">{post.title}</SmartLink>
        </Heading>
        <p className="dim mt-3">{post.description}</p>
      </div>
    </article>
  );
}
