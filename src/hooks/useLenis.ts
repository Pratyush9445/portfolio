import { useEffect } from 'react';
import type Lenis from 'lenis';

let lenis: Lenis | null = null;

/** Smooth wheel scrolling for mouse users. Touch and reduced motion keep native scrolling. */
export function useLenis(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    let frame = 0;
    import('lenis').then(({ default: LenisClass }) => {
      if (cancelled) return;
      lenis = new LenisClass({ lerp: 0.12, prevent: (node) => node.closest('dialog, [data-lenis-prevent]') !== null });
      const tick = (t: number) => { lenis?.raf(t); frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
    });
    return () => { cancelled = true; cancelAnimationFrame(frame); lenis?.destroy(); lenis = null; };
  }, [enabled]);
}

/** Distances come from scroll-padding-top in globals.css, which Lenis reads too. */
export function scrollToId(id: string, immediate = false) {
  const el = id === 'home' ? document.documentElement : document.getElementById(id);
  if (!el) return false;
  const reduce = immediate || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (lenis) lenis.scrollTo(id === 'home' ? 0 : el, { immediate });
  else if (id === 'home') scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' });
  else el.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' });
  return true;
}

export function scrollToTop() {
  lenis?.scrollTo(0, { immediate: true });
  scrollTo(0, 0);
}
