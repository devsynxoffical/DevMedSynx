import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, CalendarDays, Clock, ShieldCheck, List,
} from 'lucide-react';
import Seo from '../components/Seo';
import { getPost, posts, relatedPosts } from '../data/posts';
import { getGuide, guides, relatedGuides } from '../data/learn';

const COLLECTIONS = {
  blog: { base: '/blog', label: 'Blog', back: 'Back to blog', more: 'More from the blog', all: 'View all articles', items: posts, get: getPost, related: relatedPosts, type: 'BlogPosting' },
  learn: { base: '/learn', label: 'Learning Center', back: 'Back to guides', more: 'More guides', all: 'View all guides', items: guides, get: getGuide, related: relatedGuides, type: 'Article' },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function sectionId(heading) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function BlogPost({ collection = 'blog' }) {
  const C = COLLECTIONS[collection];
  const { slug } = useParams();
  const post = C.get(slug);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById('post-body');
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight * 0.45;
      const scrolled = Math.min(Math.max(-el.getBoundingClientRect().top, 0), Math.max(total, 1));
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  if (!post) {
    return <Navigate to={C.base} replace />;
  }

  const related = C.related(post.slug);
  const index = C.items.findIndex((item) => item.slug === post.slug);
  const prevPost = index > 0 ? C.items[index - 1] : null;
  const nextPost = index >= 0 && index < C.items.length - 1 ? C.items[index + 1] : null;

  const postUrl = `https://devmedsynx.com${C.base}/${post.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': C.type,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated || post.date,
        image: `https://devmedsynx.com${post.image}`,
        articleSection: post.category,
        inLanguage: 'en-US',
        author: { '@id': 'https://devmedsynx.com/#org' },
        publisher: { '@id': 'https://devmedsynx.com/#org' },
        mainEntityOfPage: postUrl,
        url: postUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://devmedsynx.com/' },
          { '@type': 'ListItem', position: 2, name: C.label, item: `https://devmedsynx.com${C.base}` },
          { '@type': 'ListItem', position: 3, name: post.cardTitle, item: postUrl },
        ],
      },
      ...(post.faqs?.length ? [{
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }] : []),
    ],
  };

  return (
    <main key={post.slug} className="bg-[#f7f9fb] text-[#191c1e] min-h-screen antialiased">
      <Seo
        title={post.cardTitle.includes('DevMedSynx') ? post.cardTitle : `${post.cardTitle} | DevMedSynx`}
        description={post.description}
        path={`${C.base}/${post.slug}`}
        jsonLd={jsonLd}
        image={`https://devmedsynx.com${post.image}`}
        type="article"
      />

      <div className="fixed top-16 left-0 right-0 z-40 h-[3px] bg-[#c5c5d3]/40">
        <div
          className="h-full bg-[#1e3a8a] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <section className="relative min-h-[420px] md:min-h-[520px] flex items-end overflow-hidden">
        <img loading="eager" fetchPriority="high" decoding="async"
          src={post.image}
          alt={post.imageAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#00236f] via-[#00236f]/70 to-[#00236f]/25" />
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 md:px-10 pt-28 pb-10 md:pb-14">
          <Link
            to={C.base}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-white/85 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> {C.back}
          </Link>

          <motion.div initial="hidden" animate="show" variants={fadeUp} className="mt-8 max-w-3xl">
            <span className="inline-block px-2.5 py-1 rounded-lg bg-white/15 text-white text-[11px] font-semibold uppercase tracking-wider border border-white/20">
              {post.category}
            </span>
            <h1 className="mt-4 text-[28px] leading-9 md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.02em] text-white">
              {post.title}
            </h1>
            <p className="mt-4 text-[16px] leading-7 md:text-[18px] md:leading-8 text-white/80">
              {post.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={15} />
                <time dateTime={post.date}>{post.dateLabel}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={15} /> {post.readTime}
              </span>
              <span>DevMedSynx RCM Team</span>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <article id="post-body" className="lg:col-span-8 min-w-0">
          <nav className="lg:hidden mb-6 flex flex-wrap gap-2">
            {post.sections.map((section) => (
              <a
                key={section.heading}
                href={`#${sectionId(section.heading)}`}
                className="text-[12px] font-semibold text-[#1e3a8a] bg-white border border-[#c5c5d3]/40 rounded-lg px-3 py-1.5 hover:border-[#1e3a8a]/40 hover:bg-[#eff6ff] transition-colors"
              >
                {section.heading}
              </a>
            ))}
          </nav>

          <div className="bg-white border border-[#c5c5d3]/40 rounded-xl ambient-shadow overflow-hidden">
            <div className="px-6 md:px-10 py-8 md:py-12 space-y-12">
              {post.sections.map((section, i) => (
                <section key={section.heading} id={sectionId(section.heading)} className="scroll-mt-28">
                  <div className="flex items-start gap-4 mb-4">
                    <span className="hidden sm:flex w-10 h-10 shrink-0 rounded-lg bg-[#eff6ff] text-[#1e3a8a] text-[12px] font-bold items-center justify-center">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-[20px] leading-7 md:text-[24px] md:leading-8 font-semibold tracking-[-0.01em] text-[#00236f] border-l-[3px] border-[#1e3a8a] pl-4 sm:border-0 sm:pl-0">
                      {section.heading}
                    </h2>
                  </div>
                  {section.paragraphs?.map((p) => (
                    <p key={p.slice(0, 48)} className="text-[#515f74] text-[16px] leading-7 md:text-[17px] md:leading-8 mb-4 last:mb-0">
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-5 space-y-3">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex gap-3 text-[#334155] text-[16px] leading-7">
                          <span className="mt-1.5 w-2 h-2 rounded-full bg-[#1e3a8a] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              {post.faqs?.length > 0 && (
                <section id="faq" className="scroll-mt-28">
                  <h2 className="text-[20px] leading-7 md:text-[24px] md:leading-8 font-semibold tracking-[-0.01em] text-[#00236f] mb-5">
                    Frequently asked questions
                  </h2>
                  <div className="space-y-5">
                    {post.faqs.map((f) => (
                      <div key={f.q}>
                        <h3 className="text-[17px] font-semibold text-[#00236f] mb-1.5">{f.q}</h3>
                        <p className="text-[#515f74] text-[16px] leading-7">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="bg-[#00236f] px-6 md:px-10 py-8 md:py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-white/70 font-semibold mb-1">Free practice audit</p>
                <h2 className="text-xl font-semibold text-white mb-2">See what your current cycle is leaking</h2>
                <p className="text-white/80 text-[15px] leading-6 max-w-lg">
                  A specialist will review coding, denials, and A/R for your specialty mix, and reply within one business day.
                </p>
              </div>
              <Link
                to="/contact#audit-form"
                className="inline-flex items-center justify-center gap-2 shrink-0 bg-white text-[#1e3a8a] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#eff6ff] transition-colors"
              >
                Request a free audit
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {prevPost ? (
              <Link
                to={`${C.base}/${prevPost.slug}`}
                className="group bg-white border border-[#c5c5d3]/40 rounded-xl p-5 hover:border-[#1e3a8a]/40 hover-lift"
              >
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#757682] group-hover:text-[#1e3a8a]">
                  <ArrowLeft size={14} /> Previous
                </span>
                <p className="mt-2 text-[15px] font-semibold text-[#00236f] line-clamp-2">{prevPost.cardTitle}</p>
              </Link>
            ) : <div />}
            {nextPost && (
              <Link
                to={`${C.base}/${nextPost.slug}`}
                className="group bg-white border border-[#c5c5d3]/40 rounded-xl p-5 text-right hover:border-[#1e3a8a]/40 hover-lift"
              >
                <span className="inline-flex items-center justify-end gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#757682] group-hover:text-[#1e3a8a]">
                  Next <ArrowRight size={14} />
                </span>
                <p className="mt-2 text-[15px] font-semibold text-[#00236f] line-clamp-2">{nextPost.cardTitle}</p>
              </Link>
            )}
          </div>
        </article>

        <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24 self-start">
          <div className="hidden lg:block bg-white rounded-xl border border-[#c5c5d3]/40 p-6 ambient-shadow">
            <h3 className="flex items-center gap-2 text-[13px] font-semibold text-[#00236f] uppercase tracking-wider mb-4">
              <List size={16} className="text-[#1e3a8a]" /> In this article
            </h3>
            <ol className="space-y-1">
              {post.sections.map((section, i) => (
                <li key={section.heading}>
                  <a
                    href={`#${sectionId(section.heading)}`}
                    className="flex gap-3 py-2 text-[14px] leading-5 text-[#515f74] hover:text-[#00236f] transition-colors"
                  >
                    <span className="text-[11px] font-bold text-[#1e3a8a] mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                    <span>{section.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>

          {post.links?.length > 0 && (
            <div className="bg-white rounded-xl border border-[#c5c5d3]/40 p-5 ambient-shadow">
              <h3 className="text-[13px] font-semibold text-[#00236f] uppercase tracking-wider mb-3">Related pages</h3>
              <ul className="flex flex-col gap-1">
                {post.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="flex items-center justify-between gap-2 py-2 text-[14px] font-semibold text-[#1e3a8a] hover:text-[#00236f]">
                      {l.label} <ArrowRight size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="bg-white rounded-xl border border-[#c5c5d3]/40 p-5 ambient-shadow">
              <h3 className="text-[13px] font-semibold text-[#00236f] uppercase tracking-wider mb-4">
                {C.more}
              </h3>
              <ul className="flex flex-col gap-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`${C.base}/${item.slug}`}
                      className="group flex gap-3 rounded-lg p-2 -mx-2 hover:bg-[#eff6ff] transition-colors"
                    >
                      <img loading="lazy" decoding="async"
                        src={item.image}
                        alt=""
                        className="w-[88px] h-[64px] rounded-lg object-cover shrink-0 border border-[#c5c5d3]/30"
                      />
                      <div className="min-w-0">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#1e3a8a]">
                          {item.category}
                        </span>
                        <p className="mt-0.5 text-[14px] leading-5 font-semibold text-[#00236f] group-hover:text-[#1e3a8a] line-clamp-2">
                          {item.cardTitle}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={C.base}
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1e3a8a] hover:text-[#00236f]"
              >
                {C.all} <ArrowRight size={14} />
              </Link>
            </div>
          )}

          <div className="rounded-xl overflow-hidden border border-[#c5c5d3]/40 ambient-shadow">
            <div className="bg-[#00236f] px-5 py-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/70 font-semibold mb-1">HIPAA compliant</p>
              <h3 className="text-[18px] font-semibold text-white">Request a free audit</h3>
            </div>
            <div className="bg-white p-5">
              <p className="text-[14px] leading-6 text-[#515f74] mb-4">
                Discover missed revenue and compliance leaks in your current billing cycle.
              </p>
              <Link
                to="/contact#audit-form"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1e3a8a] text-white px-5 py-2.5 rounded-lg text-sm font-semibold btn-glow hover:opacity-90 transition-all"
              >
                <ShieldCheck size={16} />
                Start the audit form
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
