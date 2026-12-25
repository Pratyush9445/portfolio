/**
 * GSAP work for the home page. Loaded after first paint, and only when motion is allowed.
 * CSS handles the simple reveals; this covers what CSS cannot: split text,
 * path-linked scrubbing and parallax tied to scroll position.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export function revealHeadline(root: HTMLElement, delay: number) {
  const lines = root.querySelectorAll<HTMLElement>('[data-line]');
  const split = SplitText.create(lines, { type: 'chars', mask: 'chars', aria: 'none' });
  gsap.from(split.chars, { yPercent: 110, delay, duration: 0.9, ease: 'expo.out', stagger: 0.022, onComplete: () => split.revert() });
  return () => split.revert();
}

/** [data-parallax="40"] drifts by that many pixels while its section scrolls past. */
export function parallax(root: HTMLElement) {
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      gsap.fromTo(el, { y: 0 }, { y: Number(el.dataset.parallax), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, ...(el.dataset.parallaxStart ? { start: el.dataset.parallaxStart } : {}) } });
    });
    // The career line fills as the timeline scrolls.
    gsap.utils.toArray<HTMLElement>('[data-timeline-fill]').forEach((el) => {
      gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top 70%', end: 'bottom 60%', scrub: true } });
    });
  }, root);
  return () => ctx.revert();
}
