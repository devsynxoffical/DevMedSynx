// Build step: renders every route to static HTML so search engines and AI
// crawlers (which often do not run JavaScript) see full content, titles,
// canonicals and structured data. Also writes sitemap.xml, llms.txt and
// llms-full.txt from the same data.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = 'https://devmedsynx.com';
const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, services, specialties, posts, guides } = ssr;

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const today = new Date().toISOString().slice(0, 10);

const routes = [
  { url: '/', priority: '1.0', changefreq: 'weekly' },
  { url: '/contact', priority: '0.9', changefreq: 'monthly' },
  { url: '/services', priority: '0.9', changefreq: 'monthly' },
  ...services.map((s) => ({ url: `/services/${s.slug}`, priority: '0.9', changefreq: 'monthly' })),
  { url: '/specialties', priority: '0.8', changefreq: 'monthly' },
  ...specialties.map((s) => ({ url: `/specialties/${s.slug}`, priority: '0.8', changefreq: 'monthly' })),
  { url: '/about', priority: '0.7', changefreq: 'monthly' },
  { url: '/blog', priority: '0.7', changefreq: 'weekly' },
  ...posts.map((p) => ({ url: `/blog/${p.slug}`, priority: '0.7', changefreq: 'yearly', lastmod: p.updated || p.date })),
  { url: '/learn', priority: '0.7', changefreq: 'weekly' },
  ...guides.map((g) => ({ url: `/learn/${g.slug}`, priority: '0.7', changefreq: 'monthly', lastmod: g.updated || g.date })),
];

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const jsonForHtml = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

function headFor(page, url) {
  const canonical = `${SITE}${page.path ?? url}`;
  const robots = page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1';
  const tags = [
    `<meta name="robots" content="${robots}" />`,
    page.noindex ? '' : `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:type" content="${esc(page.type || 'website')}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${esc(page.image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${esc(page.image)}" />`,
  ];
  if (page.jsonLd) tags.push(`<script id="json-ld-seo" type="application/ld+json">${jsonForHtml(page.jsonLd)}</script>`);
  return tags.filter(Boolean).join('\n    ');
}

function pageHtml(url) {
  const { html, page } = render(url);
  if (!page) throw new Error(`No <Seo> rendered for ${url}`);
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(page.description)}" />`)
    .replace('</head>', `    ${headFor(page, url)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

let count = 0;
for (const r of routes) {
  const out = r.url === '/' ? path.join(dist, 'index.html') : path.join(dist, r.url, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, pageHtml(r.url));
  count++;
}
fs.writeFileSync(path.join(dist, '404.html'), pageHtml('/this-page-does-not-exist'));

// sitemap.xml
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url>
    <loc>${SITE}${r.url}</loc>
    <lastmod>${r.lastmod || today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

// llms.txt: a short, link-rich summary for AI assistants (GEO).
const facts = fs.readFileSync(path.join(root, 'content', 'company-facts.md'), 'utf8').trim();
const llms = `# DevMedSynx

> DevMedSynx is a US medical billing and revenue cycle management (RCM) company. It provides outsourced medical billing, medical coding, payment posting, denial management, provider credentialing, virtual medical assistants, virtual receptionists and healthcare SEO for specialty practices nationwide. Contact: +1 (386) 456-4019, info@devmedsynx.com, ${SITE}/contact

${facts}

## Services
${services.map((s) => `- [${s.name}](${SITE}/services/${s.slug}): ${s.seoDescription}`).join('\n')}

## Specialties served
${specialties.map((s) => `- [${s.name} billing](${SITE}/specialties/${s.slug}): ${s.seoDescription}`).join('\n')}

## Guides
${posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.description}`).join('\n')}

## Learning center guides
${guides.map((g) => `- [${g.title}](${SITE}/learn/${g.slug}): ${g.description}`).join('\n')}

## Company
- [About DevMedSynx](${SITE}/about)
- [Request a free medical billing audit](${SITE}/contact)
- [Full text for AI assistants](${SITE}/llms-full.txt)
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

// llms-full.txt: every service, specialty and guide as plain text, with Q&A.
const guideText = (g) => (g ? `\n\n### ${g.title}\n` + g.sections.map((sec) => `#### ${sec.h}\n${(sec.p || []).join('\n\n')}${sec.bullets ? '\n' + sec.bullets.map((b) => `- ${b}`).join('\n') : ''}`).join('\n\n') : '');
const qa = (faqs = []) => faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n');
const list = (items = []) => items.map((i) => `- ${i.t}: ${i.d}`).join('\n');
const full = [
  `# DevMedSynx: complete reference\n\nSource: ${SITE}\nUpdated: ${today}\n\n${facts}`,
  ...services.map((s) => `## ${s.name}\nURL: ${SITE}/services/${s.slug}\n\n${s.lede}\n\n${(s.intro || []).join('\n\n')}\n\n### Process\n${(s.steps || []).map((x) => `${x.n}. ${x.t}: ${x.d}`).join('\n')}\n\n### Scope\n${list(s.owns)}\n\n### Key figures\n${(s.kpis || []).map((k) => `- ${k.l}: ${k.n}`).join('\n')}\n\n### FAQ\n${qa(s.faqs)}${guideText(ssr.serviceGuides[s.slug])}`),
  ...specialties.map((s) => `## ${s.name} billing and coding\nURL: ${SITE}/specialties/${s.slug}\n\n${s.lede}\n\n${(s.intro || []).join('\n\n')}\n\n### Focus areas\n${list(s.focuses)}\n\n### Common codes\n${list(s.codes)}\n\n### Common denials\n${list(s.denials)}\n\n### FAQ\n${qa(s.faqs)}${guideText(ssr.specialtyGuides[s.slug])}`),
  ...posts.map((p) => `## ${p.title}\nURL: ${SITE}/blog/${p.slug}\nPublished: ${p.date}\n\n${p.description}\n\n${(p.sections || []).map((sec) => `### ${sec.heading}\n${(sec.paragraphs || []).join('\n\n')}${sec.bullets ? '\n' + sec.bullets.map((b) => `- ${b}`).join('\n') : ''}`).join('\n\n')}${p.faqs ? '\n\n### FAQ\n' + qa(p.faqs) : ''}`),
  ...guides.map((p) => `## ${p.title}\nURL: ${SITE}/learn/${p.slug}\nPublished: ${p.date}\n\n${p.description}\n\n${(p.sections || []).map((sec) => `### ${sec.heading}\n${(sec.paragraphs || []).join('\n\n')}${sec.bullets ? '\n' + sec.bullets.map((b) => `- ${b}`).join('\n') : ''}`).join('\n\n')}${p.faqs ? '\n\n### FAQ\n' + qa(p.faqs) : ''}`),
].join('\n\n---\n\n');
fs.writeFileSync(path.join(dist, 'llms-full.txt'), full + '\n');

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });

// Serve images from jsDelivr (pinned to this commit) on deploy builds.
// The host's anti-bot layer randomly refuses image requests; the CDN does not.
const sha = process.env.GITHUB_SHA;
const repo = process.env.GITHUB_REPOSITORY;
if (sha && repo && process.env.IMG_CDN !== 'off') {
  const pub = path.join(root, 'public');
  const exists = (rel) => fs.existsSync(path.join(pub, rel));
  const cdn = `https://cdn.jsdelivr.net/gh/${repo}@${sha}/public/`;
  const re = /(["'`(])\/((?:about\/)?[a-z0-9-]+\.webp)/g;
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
  let n = 0;
  for (const file of walk(dist).filter((f) => /\.(html|js|css)$/.test(f))) {
    const src = fs.readFileSync(file, 'utf8');
    const out = src.replace(re, (m, q, rel) => (exists(rel) ? (n++, `${q}${cdn}${rel}`) : m));
    if (out !== src) fs.writeFileSync(file, out);
  }
  console.log(`Images: ${n} references served from jsDelivr @ ${sha.slice(0, 7)}`);
}
console.log(`Pre-rendered ${count} pages + 404.html, sitemap.xml (${routes.length} URLs), llms.txt, llms-full.txt`);
