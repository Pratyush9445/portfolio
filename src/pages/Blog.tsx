import { Button } from '@astryxdesign/core/Button';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { posts } from 'virtual:posts';
import { PostCard } from '../components/PostCard';
import { PageHeader } from '../components/ui/PageHeader';
import { SmartLink } from '../components/ui/SmartLink';
import { blogCategories } from '../config/blog';
import { formatDay } from '../utils/date';
import { searchPosts } from '../utils/search';

const used = blogCategories.filter((c) => posts.some((p) => p.category === c));
const featured = posts.find((p) => p.featured);

export default function Blog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const filtering = query.trim() !== '' || category !== 'All';
  const results = searchPosts(posts, query, category);
  const list = filtering ? results : results.filter((p) => p !== featured);

  return (
    <>
      <PageHeader title="Writing" intro="Short notes on data pipelines, containers, databases, system design and explainable models." />
      <div className="frame border-t border-border">
        <div className="pad flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="filters">
            <SegmentedControl label="Filter by category" value={category} onChange={setCategory}>
              {['All', ...used].map((c) => <SegmentedControlItem key={c} value={c} label={c} />)}
            </SegmentedControl>
          </div>
          <TextInput label="Search articles" isLabelHidden type="search" placeholder="Search articles" startIcon={<Search size={15} />} hasClear value={query} onChange={(v) => setQuery(v)} width={260} />
        </div>
        <p className="sr-only" aria-live="polite">{results.length} articles</p>
        {!filtering && featured && (
          <article className="group relative border-t border-border" data-reveal>
            <div className="pad grid gap-8 py-14 transition-colors group-hover:bg-surface md:grid-cols-[1.6fr_1fr] md:items-end md:py-20">
              <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.02] tracking-[-0.045em]"><SmartLink href={`/blog/${featured.slug}`} className="after:absolute after:inset-0">{featured.title}</SmartLink></h2>
              <div><p className="lede">{featured.description}</p><p className="dim mt-5 text-sm">{featured.category}, {formatDay(featured.date)}, <span className="whitespace-nowrap">{featured.minutes} min read</span></p></div>
            </div>
          </article>
        )}
        {list.length > 0 ? (
          <div className="cells border-t border-border md:grid-cols-2">
            {list.map((p) => <PostCard key={p.slug} post={p} level={2} />)}
            {list.length % 2 === 1 && <div aria-hidden="true" className="cell hidden md:block" />}
          </div>
        ) : (
          <div className="border-t border-border py-20">
            <EmptyState headingLevel={2} title="No articles match" description="Try a different word, or clear the filters." actions={<Button label="Clear filters" onClick={() => { setQuery(''); setCategory('All'); }} />} />
          </div>
        )}
      </div>
    </>
  );
}
