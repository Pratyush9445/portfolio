import { IconButton } from '@astryxdesign/core/IconButton';
import { m, useScroll } from 'framer-motion';
import { ArrowLeft, Check, Copy, Link2, Share2 } from 'lucide-react';
import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { useParams } from 'react-router';
import { posts } from 'virtual:posts';
import { PostCard } from '../components/PostCard';
import { Monogram } from '../components/ui/Monogram';
import { SmartLink } from '../components/ui/SmartLink';
import { siteConfig } from '../config/siteConfig';
import { articles } from '../content/articles';
import { useActiveSection } from '../hooks/useActiveSection';
import { formatDay } from '../utils/date';
import { relatedPosts } from '../utils/search';
import NotFound from './NotFound';

function useCopied() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {});
  return [copied, copy] as const;
}

function CodeBlock(props: ComponentProps<'pre'>) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, copy] = useCopied();
  return (
    <div className="codeblock">
      <pre {...props} ref={ref} tabIndex={0} />
      <span className="copy"><IconButton size="sm" variant="ghost" label={copied ? 'Copied' : 'Copy code'} icon={copied ? <Check size={14} /> : <Copy size={14} />} onClick={() => copy(ref.current?.innerText ?? '')} /></span>
    </div>
  );
}

const components = { pre: CodeBlock, table: (props: ComponentProps<'table'>) => <div className="table-scroll" tabIndex={0} role="region" aria-label="Table"><table {...props} /></div> };

function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const url = `${siteConfig.url}/blog/${slug}`;
  const [copied, copy] = useCopied();
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare('share' in navigator), []);
  return (
    <div className="flex items-center gap-1">
      <IconButton variant="ghost" label={copied ? 'Link copied' : 'Copy link'} tooltip={copied ? 'Copied' : 'Copy link'} icon={copied ? <Check size={16} /> : <Link2 size={16} />} onClick={() => copy(url)} />
      {canShare && <IconButton variant="ghost" label="Share" icon={<Share2 size={16} />} onClick={() => navigator.share({ title, url }).catch(() => {})} />}
      <a className="link ml-2 py-1 text-sm" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} rel="noopener" target="_blank">Share on LinkedIn</a>
    </div>
  );
}

const none: string[] = [];

export default function Article() {
  const { slug = '' } = useParams();
  const post = posts.find((p) => p.slug === slug);
  const Body = articles[slug];
  const body = useRef<HTMLDivElement>(null);
  const [ids] = useState(() => post?.headings.map((h) => h.id) ?? none);
  const active = useActiveSection(ids, ids.length > 0);
  const { scrollYProgress } = useScroll({ target: body, offset: ['start 0.3', 'end 0.8'] });

  if (!post || !Body) return <NotFound />;

  return (
    <article>
      <header className="frame pad pb-12 pt-28 md:pt-36">
        <SmartLink href="/blog" className="dim inline-flex items-center gap-2 py-1 text-sm hover:text-primary"><ArrowLeft size={15} /> All articles</SmartLink>
        <h1 className="mt-8 max-w-[20ch] text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[1.02] tracking-[-0.05em]">{post.title}</h1>
        <p className="lede mt-6 max-w-[58ch]">{post.description}</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm">
          <p className="dim flex items-center gap-3"><Monogram size={20} className="text-primary" />{siteConfig.name}, {formatDay(post.date)}, {post.minutes} min read</p>
          <ShareButtons title={post.title} slug={post.slug} />
        </div>
      </header>
      <div className="frame border-t border-border">
        <div className="pad grid gap-10 py-12 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16 lg:py-16">
          <nav aria-label="On this page" className="h-fit lg:sticky lg:top-28">
            <p className="text-sm font-medium">On this page</p>
            <div className="relative mt-3 pl-4">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-[var(--line)]"><m.span className="block h-full w-full origin-top bg-inverted" style={{ scaleY: scrollYProgress }} /></span>
              <ul className="space-y-0.5 text-sm">
                {post.headings.filter((h) => h.depth === 2).map((h) => (
                  <li key={h.id}><SmartLink href={`/blog/${post.slug}#${h.id}`} aria-current={active === h.id ? 'true' : undefined} className={`block py-1.5 leading-snug transition-colors hover:text-primary ${active === h.id ? 'text-primary' : 'text-secondary'}`}>{h.text}</SmartLink></li>
                ))}
              </ul>
            </div>
          </nav>
          <div ref={body} className="prose relative min-w-0"><Body components={components} /></div>
        </div>
      </div>
      <section aria-labelledby="related" className="frame border-t border-border">
        <h2 id="related" className="pad py-8 text-2xl tracking-[-0.03em]">Read next</h2>
        <div className="cells border-t border-border md:grid-cols-2">{relatedPosts(posts, post).map((p) => <PostCard key={p.slug} post={p} level={3} />)}</div>
      </section>
    </article>
  );
}
