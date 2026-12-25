import { useEffect, useState } from 'react';

/** Returns the id of the section currently under the upper third of the viewport. */
export function useActiveSection(ids: readonly string[], enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) { setActive(null); return; }
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = innerHeight * 0.35;
      let current: string | null = ids[0] ?? null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = ids.at(-1) ?? current;
      setActive(current);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    read();
    addEventListener('scroll', onScroll, { passive: true });
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [ids, enabled]);
  return active;
}
