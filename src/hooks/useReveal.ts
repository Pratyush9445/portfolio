import { useEffect } from 'react';

/**
 * One observer for every [data-reveal] and [data-draw] element, including
 * those added later by lazy sections and filters.
 */
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          io.unobserve(target);
          target.classList.add('is-in');
          setTimeout(() => target.classList.add('is-done'), 1600);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    const scan = (root: ParentNode) =>
      root.querySelectorAll('[data-reveal]:not(.is-in), [data-draw]:not(.is-in)').forEach((el) => io.observe(el));
    scan(document);
    const mo = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches('[data-reveal], [data-draw]')) io.observe(node);
          scan(node);
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}
