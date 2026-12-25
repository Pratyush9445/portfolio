import { useEffect } from 'react';
import { pageMeta } from '../utils/seo';

/** Keeps the title, description and canonical link right during in-app navigation. */
export function useSeo(pathname: string) {
  useEffect(() => {
    const p = pageMeta(pathname);
    document.title = p.title;
    const set = (selector: string, attr: string, value: string) => document.head.querySelector(selector)?.setAttribute(attr, value);
    set('meta[name="description"]', 'content', p.description);
    set('link[rel="canonical"]', 'href', p.canonical);
    set('meta[property="og:title"]', 'content', p.title);
    set('meta[property="og:description"]', 'content', p.description);
    set('meta[property="og:url"]', 'content', p.canonical);
  }, [pathname]);
}
