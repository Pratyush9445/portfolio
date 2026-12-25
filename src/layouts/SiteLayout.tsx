import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { ScrollProgress } from '../components/ScrollProgress';
import { useLenis, scrollToId, scrollToTop } from '../hooks/useLenis';
import { useRichMotion } from '../hooks/useMedia';
import { useReveal } from '../hooks/useReveal';
import { useSeo } from '../hooks/useSeo';
import { loadIslands } from '../utils/islands';

/** On a deep link, sections above can still change height while they load. Stay on the target until they settle or the visitor moves. */
function holdPosition(id: string) {
  const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
  const resize = new ResizeObserver(() => scrollToId(id, true));
  const stop = () => { resize.disconnect(); clearTimeout(timer); events.forEach((e) => removeEventListener(e, stop)); };
  const timer = setTimeout(stop, 4000);
  events.forEach((e) => addEventListener(e, stop, { passive: true }));
  resize.observe(document.body);
  return stop;
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useLenis(useRichMotion());
  useReveal();
  useSeo(pathname);

  useEffect(() => {
    // The leaving page fades for 180 ms before the next one mounts.
    const wait = first.current ? 0 : 220;
    const isFirst = first.current;
    first.current = false;
    const id = decodeURIComponent(hash.slice(1));
    let cancelled = false;
    let release = () => {};
    const timer = setTimeout(async () => {
      if (id) {
        // Sections above the target must have their height before the jump.
        if (pathname === '/') await loadIslands();
        requestAnimationFrame(() => requestAnimationFrame(() => { if (!cancelled) { scrollToId(id, isFirst); if (isFirst) release = holdPosition(id); } }));
      }
      else if (!isFirst) {
        scrollToTop();
        document.getElementById('main')?.focus({ preventScroll: true });
      }
    }, wait);
    return () => { cancelled = true; clearTimeout(timer); release(); };
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-inverted focus:px-4 focus:py-3 focus:text-[var(--color-background-body)]">
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      {children}
      <Footer />
      <div className="noise no-print" aria-hidden="true" />
    </>
  );
}
