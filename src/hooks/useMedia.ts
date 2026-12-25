import { useSyncExternalStore } from 'react';

export function useMedia(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', notify);
      return () => mq.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)', true);

/**
 * True on devices that can afford pointer and scroll effects: a mouse,
 * motion allowed, and more than a couple of cores.
 */
export function useRichMotion(): boolean {
  const pointer = useMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const cores = useSyncExternalStore(() => () => {}, () => navigator.hardwareConcurrency ?? 4, () => 1);
  return pointer && cores > 2;
}
