import { createContext, useContext, useEffect } from 'react';

export const SITE = 'https://devmedsynx.com';
export const DEFAULT_IMAGE = `${SITE}/og-image.jpg`;

// During pre-rendering the server passes a collector here, so each page's
// title, description, canonical and JSON-LD end up in the static HTML.
export const HeadContext = createContext(null);

export default function Seo({ title, description, path = '/', jsonLd, image = DEFAULT_IMAGE, noindex = false, type = 'website' }) {
  const collector = useContext(HeadContext);
  if (collector) collector.page = { title, description, path, jsonLd, image, noindex, type };

  useEffect(() => {
    document.title = title;

    const setMeta = (attr, key, value) => {
      if (!value) return;
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    const url = `${SITE}${path}`;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    const existing = document.getElementById('json-ld-seo');
    if (existing) existing.remove();
    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'json-ld-seo';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, path, jsonLd, image, noindex, type]);

  return null;
}
