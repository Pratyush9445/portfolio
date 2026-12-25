import { Button } from '@astryxdesign/core/Button';
import { posts } from 'virtual:posts';
import { PostCard } from '../components/PostCard';
import { Section } from '../components/ui/Section';

export function Writing() {
  const latest = [...posts].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 3);
  return (
    <Section id="writing" title="Writing" intro="Short notes on things worth getting right." action={<Button label="All articles" variant="secondary" href="/blog" />}>
      <div className="cells border-t border-border md:grid-cols-3">
        {latest.map((p) => <PostCard key={p.slug} post={p} level={3} />)}
      </div>
    </Section>
  );
}
