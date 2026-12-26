import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import Seo from '../components/Seo';
import { guides } from '../data/learn';

export default function Learn() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Medical Billing Learning Center',
        url: 'https://devmedsynx.com/learn',
        isPartOf: { '@id': 'https://devmedsynx.com/#website' },
        hasPart: guides.map((g) => ({ '@type': 'Article', headline: g.title, url: `https://devmedsynx.com/learn/${g.slug}` })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://devmedsynx.com/' },
          { '@type': 'ListItem', position: 2, name: 'Learning Center', item: 'https://devmedsynx.com/learn' },
        ],
      },
    ],
  };

  return (
    <main className="bg-[#f7f9fb] text-[#191c1e] min-h-screen antialiased">
      <Seo
        title="Medical Billing Learning Center: Guides & Code References | DevMedSynx"
        description="Free medical billing guides for practices: denial codes, timely filing limits, modifiers, credentialing and revenue cycle basics, written by billing specialists."
        path="/learn"
        jsonLd={jsonLd}
      />
      <header className="bg-[#eff6ff] pt-28 pb-14 px-4 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <p className="inline-flex items-center gap-2 text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-4">
            <BookOpen size={16} /> Learning Center
          </p>
          <h1 className="text-[34px] leading-10 md:text-[46px] md:leading-[54px] font-semibold tracking-tight text-[#00236f] mb-4 max-w-3xl">
            Medical billing guides and code references
          </h1>
          <p className="text-[17px] leading-7 text-[#515f74] max-w-2xl">
            Plain-language answers to the billing questions practices ask most: what a denial code means, how long you have to file, and how to fix the problem for good.
          </p>
        </div>
      </header>

      <section className="max-w-[1200px] mx-auto px-4 md:px-10 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((g) => (
            <Link
              key={g.slug}
              to={`/learn/${g.slug}`}
              className="group bg-white border border-[#c5c5d3]/40 rounded-xl overflow-hidden hover:border-[#1e3a8a]/40 hover-lift ambient-shadow flex flex-col"
            >
              <img loading="lazy" decoding="async" src={g.image} alt={g.imageAlt} className="w-full h-44 object-cover" />
              <div className="p-5 flex flex-col flex-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1e3a8a]">{g.category}</span>
                <h2 className="mt-2 text-[18px] leading-6 font-semibold text-[#00236f] group-hover:text-[#1e3a8a]">{g.cardTitle}</h2>
                <p className="mt-2 text-[14px] leading-6 text-[#515f74] flex-1">{g.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1e3a8a]">
                  Read the guide <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
