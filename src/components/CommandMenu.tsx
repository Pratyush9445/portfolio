import { CommandPalette, CommandPaletteInput } from '@astryxdesign/core/CommandPalette';
import { createStaticSource } from '@astryxdesign/core/Typeahead';
import { useMemo, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router';
import { posts } from 'virtual:posts';
import { navigation, siteConfig } from '../config/siteConfig';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { socialLinks } from '../data/socialLinks';
import { scrollToId } from '../hooks/useLenis';
import { useThemeMode } from '../hooks/useTheme';

interface Command { id: string; label: string; auxiliaryData: { kind: string; keywords: string[]; run: () => void } }

export default function CommandMenu({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate();
  const { toggle } = useThemeMode();

  const commands = useMemo<Command[]>(() => {
    const cmd = (id: string, label: string, kind: string, run: () => void, keywords: string[] = []): Command => ({ id, label, auxiliaryData: { kind, keywords, run } });
    const goTo = (id: string) => () => { if (location.pathname !== '/' || !scrollToId(id)) navigate(`/#${id}`); };
    return [
      ...navigation.map((n) => cmd(`nav-${n.id}`, n.label, 'Section', goTo(n.id))),
      cmd('all-projects', 'All projects', 'Page', () => navigate('/projects')),
      cmd('writing', 'Writing', 'Page', () => navigate('/blog'), ['blog', 'articles']),
      cmd('resume', 'Read resume', 'Page', () => navigate('/resume'), ['cv']),
      cmd('resume-pdf', 'Download resume as PDF', 'Action', () => { window.open(siteConfig.resume, '_blank', 'noopener'); }, ['cv']),
      cmd('theme', 'Switch theme', 'Action', () => toggle(), ['dark', 'light', 'mode']),
      cmd('copy-email', 'Copy email address', 'Action', () => { void navigator.clipboard?.writeText(profile.email); }, ['contact']),
      ...socialLinks.filter((l) => l.id !== 'email').map((l) => cmd(l.id, `Open ${l.label}`, 'Link', () => { window.open(l.href, '_blank', 'noopener'); })),
      ...projects.map((p) => cmd(`project-${p.slug}`, p.title, p.status === 'Concept' ? 'Design study' : 'Project', () => navigate(`/projects/${p.slug}`), [...p.stack, p.area])),
      ...posts.map((p) => cmd(`post-${p.slug}`, p.title, 'Article', () => navigate(`/blog/${p.slug}`), [p.category])),
    ];
  }, [navigate, toggle]);

  const source = useMemo(() => createStaticSource(commands, { keywords: (c) => c.auxiliaryData.keywords }), [commands]);

  // Enter opens the top result, even before the arrow keys have highlighted one.
  const openFirst = (e: KeyboardEvent) => {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || !(e.target instanceof HTMLInputElement) || e.target.getAttribute('aria-activedescendant')) return;
    e.preventDefault();
    e.stopPropagation();
    e.target.closest('dialog')?.querySelector<HTMLElement>('[role="option"]')?.click();
  };

  return (
    <div className="palette" onKeyDownCapture={openFirst}>
      <CommandPalette<Command>
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        searchSource={source}
        input={<CommandPaletteInput placeholder="Search sections, projects and articles" label="Search the site" />}
        emptySearchText="Nothing matches. Try a technology, like Kafka."
        onValueChange={(id) => {
          onOpenChange(false);
          // Let the dialog release the page scroll before moving.
          setTimeout(() => commands.find((c) => c.id === id)?.auxiliaryData.run(), 60);
        }}
        renderItem={(item) => (
          <span className="flex w-full items-center justify-between gap-4">
            <span className="truncate">{item.label}</span>
            <span className="mono dim flex-none">{item.auxiliaryData.kind}</span>
          </span>
        )}
      />
    </div>
  );
}
