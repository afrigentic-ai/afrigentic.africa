import { useEffect } from 'react';

const SITE = 'Afrigentic';

function setMeta(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/** Per-page title, description and Open Graph tags. */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const full = title ? `${title} · ${SITE}` : `${SITE} · Your cameras already see your business`;
    document.title = full;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', full);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', `https://afrigentic.africa${location.pathname}`);
    let canon = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement('link');
      canon.rel = 'canonical';
      document.head.appendChild(canon);
    }
    canon.href = `https://afrigentic.africa${location.pathname === '/' ? '/' : location.pathname}`;
  }, [title, description]);
}
