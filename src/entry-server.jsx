import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { HeadContext } from './components/Seo';

export function render(url) {
  const collector = { page: null };
  const html = renderToString(
    <HeadContext.Provider value={collector}>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </HeadContext.Provider>,
  );
  return { html, page: collector.page };
}

export { services } from './data/services';
export { specialties } from './data/specialties';
export { posts } from './data/posts';
export { guides } from './data/learn';
export { serviceGuides, specialtyGuides } from './data/guides';
