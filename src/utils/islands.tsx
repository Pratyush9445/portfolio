import { Suspense, lazy, type ComponentType } from 'react';

/**
 * Below-the-fold sections arrive as finished HTML and hydrate only when they are
 * needed: near the viewport, on the first interaction, or before an in-app jump.
 * Until then their JavaScript is not downloaded.
 */
let release: () => void = () => {};
const interacted = typeof window === 'undefined' ? Promise.resolve() : new Promise<void>((resolve) => { release = resolve; });

if (typeof window !== 'undefined') {
  const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
  const go = () => { release(); events.forEach((e) => removeEventListener(e, go)); };
  events.forEach((e) => addEventListener(e, go, { passive: true }));
}

function near(id: string): Promise<void> {
  const el = typeof document === 'undefined' ? null : document.getElementById(id);
  if (!el) return Promise.resolve();
  return new Promise((resolve) => {
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting || !el.isConnected) { io.disconnect(); resolve(); }
    }, { rootMargin: '300px 0px' });
    io.observe(el);
  });
}

const loaders: (() => Promise<unknown>)[] = [];

/** Downloads every section, for actions that touch the whole page, such as the theme switch. */
export function loadIslands(): Promise<unknown> {
  release();
  return Promise.all(loaders.map((load) => load()));
}

export function island(id: string, load: () => Promise<{ default: ComponentType }>) {
  loaders.push(load);
  const Component = lazy(() => Promise.race([near(id), interacted]).then(load));
  return function Island() {
    return (
      <Suspense fallback={<section id={id} className="frame min-h-screen" aria-busy="true" />}>
        <Component />
      </Suspense>
    );
  };
}
