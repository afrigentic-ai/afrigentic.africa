import { useEffect } from 'react';
import META from '@/config/meta.json';

export type PagePath = keyof typeof META;
const SITE = 'Afrigentic';
const ORIGIN = 'https://afrigentic.africa';

/** The browser-tab and search title for a page. scripts/route-html.mjs writes the same into each page's static HTML. */
export function pageTitle(path: PagePath) {
  const m = META[path] as { full?: string; title: string };
  return m.full ?? `${m.title} · ${SITE}`;
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/** Per-page title, description, canonical and Open Graph tags, from src/config/meta.json. */
export function usePageMeta(path: PagePath) {
  useEffect(() => {
    const full = pageTitle(path);
    const { description } = META[path];
    document.title = full;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', full);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    const url = `${ORIGIN}${path === '/404' ? location.pathname : path}`;
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    let canon = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement('link');
      canon.rel = 'canonical';
      document.head.appendChild(canon);
    }
    canon.href = url;
  }, [path]);
}
