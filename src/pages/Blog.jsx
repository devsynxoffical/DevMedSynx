import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Search, Shield } from 'lucide-react';
import Seo from '../components/Seo';
import { submitLead } from '../lib/lead';
import { categories, posts } from '../data/posts';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'DevMedSynx Blog',
  url: 'https://devmedsynx.com/blog',
  description: "Expert insights, regulatory updates, and strategic guidance to optimize your healthcare facility's financial health.",
  publisher: {
    '@type': 'Organization',
    name: 'DevMedSynx',
    url: 'https://devmedsynx.com',
  },
  blogPost: posts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `https://devmedsynx.com/blog/${post.slug}`,
    datePublished: post.date,
    description: post.excerpt,
  })),
};

export default function Blog() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const counts = useMemo(() => {
    const acc = { All: posts.length };
    categories.forEach((cat) => {
      acc[cat] = posts.filter((p) => p.category === cat).length;
    });
    return acc;
  }, []);

  const categoryFilters = [
    { id: 'All', label: 'All Blogs' },
    ...categories.map((cat) => ({ id: cat, label: cat })),
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesQuery = !q || [post.title, post.cardTitle, post.excerpt, post.category].join(' ').toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  const [subError, setSubError] = useState('');
  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubError('');
    submitLead({ type: 'newsletter', email })
      .then(() => setSubscribed(true))
      .catch((err) => setSubError(err.message));
  };

  return (
    <main className="bg-[#f7f9fb] text-[#191c1e] min-h-screen flex flex-col antialiased">
      <Seo
        title="Medical Billing Blog: RCM Guides & Denial Fixes | DevMedSynx"
        description="Practical medical billing guides: denial fixes, billing vs coding, in-house vs outsourced costs and revenue cycle tips for US practices."
        path="/blog"
        jsonLd={jsonLd}
      />

      <header className="bg-[#eff6ff] pt-28 pb-14 px-4 md:px-10">
        <div className="max-w-[1440px] mx-auto text-center">
          <h1 className="text-[32px] leading-10 md:text-[48px] md:leading-[56px] font-semibold tracking-[-0.02em] text-[#00236f] mb-4">
            DevMedSynx <span className="text-[#1e3a8a]">Blog</span>
          </h1>
          <p className="text-[18px] leading-7 text-[#515f74] max-w-2xl mx-auto">
            Expert insights, regulatory updates, and strategic guidance to optimize your healthcare facility's financial health.
          </p>
        </div>
      </header>

      <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          {filtered.length === 0 && (
            <div className="bg-white border border-[#c5c5d3]/30 rounded-xl p-10 text-center">
              <p className="text-[#00236f] font-medium mb-2">No articles match that search.</p>
              <button
                type="button"
                onClick={() => { setQuery(''); setActiveCategory('All'); }}
                className="text-[14px] leading-5 font-semibold text-[#1e3a8a] hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            {filtered.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-xl border border-[#c5c5d3]/30 overflow-hidden ambient-shadow hover-lift flex flex-col"
              >
                <Link to={`/blog/${post.slug}`} className="block h-36 overflow-hidden">
                  <img loading="lazy" decoding="async" src={post.image} alt={post.imageAlt} className="w-full h-full object-cover" />
                </Link>
                <div className="p-4 flex flex-col flex-1">
                  <span className={`${post.tagClass} self-start px-2 py-0.5 rounded text-[11px] leading-4 font-medium uppercase tracking-wider mb-2`}>
                    {post.category}
                  </span>
                  <h2 className="text-[16px] leading-5 font-medium text-[#00236f] mb-1.5 line-clamp-2">
                    <Link to={`/blog/${post.slug}`} className="hover:text-[#1e3a8a] transition-colors">
                      {post.cardTitle}
                    </Link>
                  </h2>
                  <p className="text-[#515f74] text-[13px] leading-5 line-clamp-2 mb-3 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <time dateTime={post.date} className="text-[11px] leading-4 font-medium uppercase tracking-wider text-[#757682]">
                      {post.dateLabel}
                    </time>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="w-8 h-8 rounded-full bg-[#1e3a8a] text-white flex items-center justify-center hover:bg-[#00236f] transition-colors"
                      aria-label={`Read ${post.cardTitle}`}
                    >
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24 self-start">
          <div className="blog-side-shadow">
            <div className="blog-side-panel bg-white border border-[#c5c5d3]/30 p-6">
            <h3 className="text-[13px] leading-4 font-bold text-[#00236f] mb-2 uppercase tracking-wider">
              Search Resources
            </h3>
            <div className="relative">
              <Search size={16} strokeWidth={1.75} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9ca3af] pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full bg-[#f7f9fb] border border-[#d1d5db] rounded-md py-2.5 pl-9 pr-3 text-[14px] leading-5 text-[#191c1e] placeholder:text-[#9ca3af] outline-none focus:border-[#00236f]"
              />
            </div>
            </div>
          </div>

          <div className="blog-side-shadow">
            <div className="blog-side-panel bg-white border border-[#c5c5d3]/30 p-6">
            <h3 className="text-[14px] leading-5 font-semibold text-[#00236f] mb-4 uppercase tracking-wider">
              Categories
            </h3>
            <ul className="flex flex-col">
              {categoryFilters.map((item, i) => (
                <li key={item.id} className={i === 0 ? '' : 'border-t border-[#c5c5d3]/50'}>
                  <button
                    type="button"
                    onClick={() => setActiveCategory(item.id)}
                    className="w-full flex justify-between items-center py-3 group"
                  >
                    <span className={`text-[16px] leading-6 ${activeCategory === item.id ? 'text-[#00236f] font-medium' : 'text-[#515f74] group-hover:text-[#00236f]'} transition-colors`}>
                      {item.label}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[12px] leading-4 font-medium ${activeCategory === item.id ? 'bg-[#1e3a8a] text-white' : 'bg-[#e6e8ea] text-[#515f74]'}`}>
                      {String(counts[item.id] || 0).padStart(2, '0')}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            </div>
          </div>

          <div className="blog-side-shadow">
            <div className="blog-side-panel bg-[#eff6ff] border border-[#dce1ff] p-6">
            <h3 className="text-[20px] leading-7 font-medium text-[#00236f] mb-2">Healthcare Insights</h3>
            <p className="text-[#515f74] text-[16px] leading-6 mb-5">
              Join 5,000+ providers receiving our weekly brief on RCM excellence.
            </p>
            {subscribed ? (
              <p className="text-[14px] leading-5 font-semibold text-[#00236f]">You are on the list. Watch your inbox.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <label className="block">
                  <span className="contact-label">Email Address</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="blog-input"
                    autoComplete="email"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full bg-[#1e3a8a] text-white py-2.5 rounded-lg text-[14px] leading-5 font-semibold hover:bg-[#00236f] transition-colors"
                >
                  Subscribe
                </button>
                {subError && <p role="alert" className="text-[13px] text-red-700">{subError}</p>}
              </form>
            )}
            </div>
          </div>

          <div className="blog-side-shadow">
          <div className="blog-side-panel relative overflow-hidden min-h-[240px] p-6 text-white flex flex-col justify-end">
            <img loading="lazy" decoding="async"
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#00236f]/80" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <Shield size={18} className="text-white" />
                <span className="text-[12px] font-semibold uppercase tracking-wider">Free Audit</span>
              </div>
              <h3 className="text-[20px] leading-7 font-medium mb-2">Request a Free Audit</h3>
              <p className="text-[14px] leading-5 text-white/85 mb-5">
                Discover missed revenue and compliance leaks in your current billing cycle today.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-[#1e3a8a] text-white px-5 py-2.5 rounded-lg text-[14px] leading-5 font-semibold hover:bg-white hover:text-[#00236f] transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
