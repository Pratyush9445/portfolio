import { loadIslands } from '../utils/islands';
import { createContext, use, useCallback, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';

export type Mode = 'light' | 'dark';
const KEY = 'theme';

interface ThemeValue { mode: Mode; toggle: (origin?: { x: number; y: number }) => void }
const ThemeModeContext = createContext<ThemeValue>({ mode: 'dark', toggle: () => {} });
export const useThemeMode = () => use(ThemeModeContext);

const useIsoLayoutEffect = typeof window === 'undefined' ? () => {} : useLayoutEffect;

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  // The pages are prerendered dark. The inline script in index.html has already
  // applied a stored choice to <html>, and this picks it up before first paint.
  const [mode, setMode] = useState<Mode>('dark');
  useIsoLayoutEffect(() => {
    if (document.documentElement.dataset.initialTheme !== 'light') return;
    // A context change above a section that is still waiting to hydrate would make
    // React throw its prerendered HTML away, so every section loads first.
    // The CSS already shows the light theme in the meantime.
    let live = true;
    const ready = location.pathname === '/' ? loadIslands() : Promise.resolve();
    void ready.then(() => { if (live) setMode('light'); });
    return () => { live = false; };
  }, []);

  const toggle = useCallback(async (origin?: { x: number; y: number }) => {
    // Sections that have not hydrated yet cannot receive the new theme.
    await loadIslands();
    const next: Mode = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    const apply = () => {
      document.documentElement.dataset.theme = next;
      setMode(next);
      try { localStorage.setItem(KEY, next); } catch { /* storage can be blocked */ }
    };
    const root = document.documentElement.style;
    root.setProperty('--tx', `${origin?.x ?? innerWidth}px`);
    root.setProperty('--ty', `${origin?.y ?? 0}px`);
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    document.startViewTransition(apply);
  }, []);

  const value = useMemo(() => ({ mode, toggle }), [mode, toggle]);
  return <ThemeModeContext value={value}>{children}</ThemeModeContext>;
}
