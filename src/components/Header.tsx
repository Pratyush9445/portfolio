import { Button } from '@astryxdesign/core/Button';
import { IconButton } from '@astryxdesign/core/IconButton';
import { Command } from 'lucide-react';
import { Download } from 'lucide-react';
import { Menu } from 'lucide-react';
import { Moon } from 'lucide-react';
import { Sun } from 'lucide-react';
import { Suspense, lazy, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useLocation } from 'react-router';
import { navigation, siteConfig } from '../config/siteConfig';
import { useActiveSection } from '../hooks/useActiveSection';
import { useThemeMode } from '../hooks/useTheme';
import { Monogram } from './ui/Monogram';
import { SmartLink } from './ui/SmartLink';

const loadPalette = () => import('./CommandMenu');
const CommandMenu = lazy(loadPalette);
const MobileMenu = lazy(() => import('./MobileMenu'));

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const hrefFor = (id: string) => (id === 'home' ? '/#home' : `/#${id}`);

export function Header() {
  const { pathname } = useLocation();
  const { mode, toggle } = useThemeMode();
  const ids = useMemo(() => navigation.map((n) => n.id), []);
  const section = useActiveSection(ids, pathname === '/');
  const active = pathname.startsWith('/projects') ? 'projects' : section;

  const [palette, setPalette] = useState({ open: false, loaded: false });
  const [menu, setMenu] = useState({ open: false, loaded: false });
  const openPalette = () => setPalette({ open: true, loaded: true });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((p) => ({ open: !p.open, loaded: true }));
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  // One pill slides between links: it sits under the hovered link, or the active one.
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const target = hovered ?? active;
  useIsoLayoutEffect(() => {
    const link = target ? list.current?.querySelector<HTMLElement>(`[data-nav="${target}"]`) : null;
    if (!pill.current) return;
    pill.current.style.opacity = link ? '1' : '0';
    if (link) {
      pill.current.style.width = `${link.offsetWidth}px`;
      pill.current.style.transform = `translate3d(${link.offsetLeft}px, 0, 0)`;
    }
  }, [target]);

  const onTheme = (e: MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  return (
    <header className="no-print pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-4">
      <nav aria-label="Main" className="glass pointer-events-auto flex w-full max-w-[1080px] items-center gap-1 rounded-lg p-1.5 lg:w-auto">
        <SmartLink href="/#home" className="group flex h-9 items-center gap-2.5 rounded-md pl-2 pr-3 text-sm font-medium" aria-label="Pratyush Purwar, home">
          <Monogram size={22} />
          <span className="lg:hidden">Pratyush Purwar</span>
        </SmartLink>

        <ul ref={list} className="relative hidden items-center lg:flex" onPointerLeave={() => setHovered(null)}>
          <span ref={pill} aria-hidden="true" className="absolute left-0 top-0 h-full rounded-md bg-[var(--raised)] opacity-0 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          {navigation.map((item) => (
            <li key={item.id}>
              <SmartLink
                href={hrefFor(item.id)}
                data-nav={item.id}
                onPointerEnter={() => setHovered(item.id)}
                aria-current={active === item.id ? 'true' : undefined}
                className={`relative flex h-9 items-center px-3 text-sm transition-colors ${active === item.id ? 'text-primary' : 'text-secondary hover:text-primary'}`}
              >
                {item.label}
              </SmartLink>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <IconButton label="Open command menu" tooltip="Command menu (Ctrl or Cmd + K)" variant="ghost" icon={<Command size={16} />} onClick={openPalette} onPointerEnter={() => void loadPalette()} />
          <IconButton label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} variant="ghost" icon={mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />} onClick={onTheme} />
          <span className="hidden sm:inline-flex">
            <Button label="Resume" variant="primary" href={siteConfig.resume} icon={<Download size={15} />} {...{ download: '' }} />
          </span>
          <span className="lg:hidden">
            <IconButton label="Open menu" variant="ghost" icon={<Menu size={18} />} onClick={() => setMenu({ open: true, loaded: true })} />
          </span>
        </div>
      </nav>
      <Suspense fallback={null}>
        {palette.loaded && <CommandMenu isOpen={palette.open} onOpenChange={(open) => setPalette((p) => ({ ...p, open }))} />}
        {menu.loaded && <MobileMenu isOpen={menu.open} onOpenChange={(open) => setMenu((p) => ({ ...p, open }))} active={active} />}
      </Suspense>
    </header>
  );
}
