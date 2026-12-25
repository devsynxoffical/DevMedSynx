import React, { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight,
  Clock, Phone, Receipt, Search, ShieldCheck, Code2, Headset, Stethoscope,
  Wallet, BadgeCheck, Clipboard, Zap, TrendingUp, CheckCircle2, PhoneCall,
  Clock3, Activity
} from 'lucide-react';
import Seo from '../components/Seo';
import { adjacentServices, getService, services } from '../data/services';
import { serviceGuides } from '../data/guides';
import { featuredSpecialties } from '../data/specialties';
import { Guide, LinkCloud } from '../components/GuideSection';

const SITE = 'https://devmedsynx.com';

const icons = {
  'medical-billing': Receipt,
  'revenue-cycle-management': TrendingUp,
  'virtual-medical-assistant': Stethoscope,
  'medical-coding': Code2,
  'payment-posting': Wallet,
  'virtual-receptionist': Headset,
  'healthcare-seo': Search,
  credentialing: ShieldCheck,
};

const serviceImages = {
  'revenue-cycle-management': {
    banner: '/command-center.webp',
    detail: '/command-center-4.webp'
  },
  'medical-billing': {
    banner: '/home-hero-5.webp',
    detail: '/command-center-3.webp'
  },
  'virtual-medical-assistant': {
    banner: '/vma-banner.webp',
    detail: '/vma-detail.webp'
  },
  'medical-coding': {
    banner: '/coding-banner.webp',
    detail: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800'
  },
  'payment-posting': {
    banner: '/services-hero.webp',
    detail: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800'
  },
  'virtual-receptionist': {
    banner: '/receptionist-banner.webp',
    detail: '/receptionist-detail.webp'
  },
  'healthcare-seo': {
    banner: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200',
    detail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800'
  },
  'credentialing': {
    banner: '/credentialing-banner.webp',
    detail: '/credentialing-detail.webp'
  }
};

const hours = [
  { d: 'Monday - Friday', t: '8:00 AM - 6:00 PM ET' },
  { d: 'Saturday', t: 'Closed' },
  { d: 'Sunday', t: 'Closed' },
  { d: 'Audit reply', t: '1 business day' },
];

function getStepIcon(title) {
  const t = title.toLowerCase();
  if (t.includes('capture') || t.includes('ingest') || t.includes('file') || t.includes('read') || t.includes('scope') || t.includes('map')) {
    return Clipboard;
  }
  if (t.includes('scrub') || t.includes('assign') || t.includes('verify') || t.includes('build') || t.includes('access') || t.includes('post')) {
    return ShieldCheck;
  }
  if (t.includes('submit') || t.includes('cover') || t.includes('edit') || t.includes('reconcile') || t.includes('book') || t.includes('chase')) {
    return Zap;
  }
  if (t.includes('collect') || t.includes('report') || t.includes('coach') || t.includes('bill') || t.includes('hand off') || t.includes('prove') || t.includes('link')) {
    return TrendingUp;
  }
  return Activity;
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services;
    return services.filter((item) => (
      item.name.toLowerCase().includes(q) || item.short.toLowerCase().includes(q)
    ));
  }, [query]);

  const jsonLd = useMemo(() => {
    const page = getService(slug);
    if (!page) return null;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: page.name,
          description: page.seoDescription,
          url: `${SITE}/services/${page.slug}`,
          serviceType: page.name,
          areaServed: 'US',
          provider: { '@type': 'Organization', name: 'DevMedSynx', url: SITE },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services` },
            { '@type': 'ListItem', position: 3, name: page.name, item: `${SITE}/services/${page.slug}` },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
      ],
    };
  }, [slug]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = icons[service.slug] || Receipt;
  const { prev, next } = adjacentServices(service.slug);
  const related = (service.related || [])
    .map((itemSlug) => getService(itemSlug))
    .filter(Boolean);

  return (
    <main key={service.slug} className="bg-[#f7f9fb] text-[#191c1e] min-h-screen antialiased">
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/services/${service.slug}`}
        jsonLd={jsonLd}
      />

      <section className="bg-gradient-to-r from-[#00236f] to-[#1e3a8a] text-white pt-36 pb-20 relative overflow-hidden">
        {/* Decorative background grid elements */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        
        <div className="relative max-w-[1200px] mx-auto px-4 md:px-8">
          <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 inline-block tracking-wider uppercase backdrop-blur-sm">
            Service Details
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
            {service.name}
          </h1>
          <p className="text-sm text-gray-300 flex items-center gap-2">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} className="text-gray-400" />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="text-white font-medium">{service.short}</span>
          </p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
              <p className="text-[#00236f] font-bold text-lg mb-4">Search Services</p>
              <div className="relative flex gap-2">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search services..."
                  className="w-full pl-4 pr-12 py-3 text-sm bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-[#1e3a8a] text-[#334155] transition-colors"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#1e3a8a] text-white flex items-center justify-center pointer-events-none">
                  <Search size={16} />
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
              <p className="text-[#00236f] font-bold text-lg mb-4">All Services</p>
              <nav aria-label="All services">
                <ul className="space-y-2">
                  {filtered.map((item) => {
                    const on = item.slug === service.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          to={`/services/${item.slug}`}
                          className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                            on
                              ? 'bg-[#1e3a8a] text-white shadow-md shadow-[#1e3a8a]/20 scale-[1.02]'
                              : 'text-[#334155] hover:bg-gray-50 hover:text-[#1e3a8a]'
                          }`}
                        >
                          {item.short}
                          <ChevronRight size={16} className={on ? 'text-white' : 'text-[#757682]'} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="bg-[#1e3a8a] text-white rounded-2xl p-6 shadow-lg relative overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-white/5 blur-2xl" />
              
              <p className="text-lg font-bold mb-5 flex items-center gap-2">
                <Clock3 size={18} />
                Operational Hours
              </p>
              <ul className="space-y-3.5 text-sm">
                {hours.map((row) => (
                  <li key={row.d} className="flex items-start justify-between gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <span className="text-white/70">{row.d}</span>
                    <span className="font-semibold text-right">{row.t}</span>
                  </li>
                ))}
              </ul>
              <a href="tel:+13864564019" className="mt-6 flex items-center gap-2.5 text-sm font-bold text-white hover:opacity-90 transition-opacity">
                <PhoneCall size={16} />
                +1 (386) 456-4019
              </a>
              <Link
                to="/contact#audit-form"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-white text-[#00236f] px-5 py-3 rounded-xl text-sm font-bold shadow-md hover:bg-gray-50 transition-colors"
              >
                Request Free Audit
              </Link>
            </div>
          </aside>

          <article className="lg:col-span-8">
            <div className="svc-article-visual rounded-2xl overflow-hidden mb-10 shadow-md">
              <img loading="eager" fetchPriority="high" decoding="async" 
                src={serviceImages[service.slug]?.banner || 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200'} 
                alt={service.name} 
                className="w-full h-[400px] object-cover" 
              />
            </div>

            <div className="grid grid-cols-3 gap-6 mb-12">
              {service.kpis.map((item) => (
                <div key={item.l} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                  <span className="text-[#1e3a8a] text-xs font-bold uppercase tracking-wider mb-2 block">{item.l}</span>
                  <b className="text-3xl font-extrabold text-[#00236f]">{item.n}</b>
                </div>
              ))}
            </div>

            <p className="inline-flex items-center gap-2 text-[#1e3a8a] text-xs font-bold uppercase tracking-widest mb-3">
              <Icon size={14} />
              {service.name}
            </p>
            <h2 className="text-[28px] leading-9 md:text-[36px] md:leading-[44px] font-semibold text-[#00236f] mb-4">
              {service.h1}
            </h2>
            <p className="text-[16px] leading-7 text-[#515f74] mb-10">
              {service.lede}
            </p>

            <h3 className="text-[24px] md:text-[28px] font-semibold text-[#00236f] mb-4">
              What is {service.short}?
            </h3>
            {service.intro.map((para) => (
              <p key={para.slice(0, 36)} className="text-[15px] leading-7 text-[#515f74] mb-4">
                {para}
              </p>
            ))}

            <div className="my-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1.5 h-8 bg-[#1e3a8a] rounded-full" />
                <h3 className="text-2xl font-bold text-[#00236f]">{service.processTitle}</h3>
              </div>
              <p className="text-[#515f74] text-[15px] leading-relaxed mb-8">{service.audienceLede}</p>
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div>
                  <img loading="lazy" decoding="async" 
                    src={serviceImages[service.slug]?.detail || 'https://images.unsplash.com/photo-1576091160399-11cbbe989951?q=80&w=800'} 
                    alt="Process detail" 
                    className="w-full h-[360px] object-cover rounded-2xl shadow-md border border-gray-100"
                  />
                </div>
                <div className="space-y-4">
                  {service.steps.map((step) => {
                    const StepIcon = getStepIcon(step.t);
                    return (
                      <div key={step.n} className="flex gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                        <div className="w-12 h-12 rounded-xl bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center shrink-0">
                          <StepIcon size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-[#00236f] text-base flex items-center gap-2">
                            <span className="text-xs text-gray-400 font-normal">Step {step.n}</span>
                            {step.t}
                          </h4>
                          <p className="text-gray-500 text-sm mt-1 leading-relaxed">{step.d}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 my-16">
              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-[#1e3a8a] rounded-full" />
                    <h3 className="text-xl font-bold text-[#00236f]">Why Choose Us?</h3>
                  </div>
                  <p className="text-xs text-gray-400 mb-6 uppercase tracking-wider font-semibold">{service.audienceTitle}</p>
                  <ul className="space-y-4">
                    {service.owns.map((item) => (
                      <li key={item.t} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#334155]">
                        <div className="mt-0.5 w-5 h-5 rounded-full bg-[#eff6ff] text-[#1e3a8a] inline-flex items-center justify-center shrink-0">
                          <CheckCircle2 size={14} className="text-[#1e3a8a]" />
                        </div>
                        <span>
                          <strong className="text-[#00236f] block mb-0.5">{item.t}</strong>
                          <span className="text-gray-500 text-sm">{item.d}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-[#1e3a8a] rounded-full" />
                    <h3 className="text-xl font-bold text-[#00236f]">{service.weekTitle}</h3>
                  </div>
                  <p className="text-xs text-gray-400 mb-6 uppercase tracking-wider font-semibold">Built for {service.audience.slice(0, 3).join(', ')}, and other specialty mixes.</p>
                  <ul className="space-y-4">
                    {service.week.map((item) => (
                      <li key={item.d} className="flex items-start gap-4 text-[15px] leading-relaxed text-[#334155]">
                        <span className="mt-0.5 px-3 py-1 rounded-lg bg-[#eff6ff] text-[#1e3a8a] text-xs font-bold shrink-0">
                          {item.d}
                        </span>
                        <span className="text-gray-600 text-sm font-medium">
                          {item.t}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <Guide guide={serviceGuides[service.slug]} />

            <div className="my-16">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1.5 h-8 bg-[#1e3a8a] rounded-full" />
                <h3 className="text-2xl font-bold text-[#00236f]">{service.faqsTitle}</h3>
              </div>
              <div className="space-y-4">
                {service.faqs.map((faq) => (
                  <details key={faq.q} className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-[16px] font-bold text-[#00236f]">
                      {faq.q}
                      <span className="w-8 h-8 rounded-full bg-[#eff6ff] text-[#1e3a8a] inline-flex items-center justify-center group-open:rotate-180 transition-transform duration-200">
                        <ChevronDown size={16} />
                      </span>
                    </summary>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#515f74] border-t border-gray-50 pt-4">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>

            {related.length > 0 && (
              <div>
                <h3 className="text-[22px] font-semibold text-[#00236f] mb-4">Related desks</h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {related.map((item) => {
                    const RelIcon = icons[item.slug] || Receipt;
                    return (
                      <Link
                        key={item.slug}
                        to={`/services/${item.slug}`}
                        className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-[#1e3a8a]/40 shadow-sm hover:shadow-md transition-all"
                      >
                        <span className="w-10 h-10 rounded-xl bg-[#eff6ff] text-[#1e3a8a] inline-flex items-center justify-center mb-3">
                          <RelIcon size={18} />
                        </span>
                        <p className="text-sm font-bold text-[#00236f]">{item.short}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </article>
        </div>
      </div>

      <LinkCloud
        title={`${service.short} by specialty`}
        lede="Specialty billing pages with the codes, denials and payer rules we handle for each one."
        items={featuredSpecialties.map((sp) => ({ to: `/specialties/${sp.slug}`, label: `${sp.short} billing services` }))}
      />

      <section className="bg-[#0f172a] text-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-white/70 text-sm font-bold flex items-center gap-2 mb-2">
              <BadgeCheck size={16} />
              HIPAA compliant handling on this service.
            </p>
            <h2 className="text-[26px] md:text-[32px] font-semibold">{service.ctaTitle}</h2>
            <p className="text-white/75 leading-7 mt-2 max-w-xl">{service.ctaLede}</p>
          </div>
          <Link
            to="/contact#audit-form"
            className="btn-glow inline-flex items-center justify-center gap-2 bg-[#1e3a8a] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#1e40af] shrink-0"
          >
            Start a free audit <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {prev ? (
          <Link to={`/services/${prev.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#00236f] hover:text-[#1e3a8a]">
            <ArrowLeft size={16} /> {prev.short}
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/services/${next.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#00236f] hover:text-[#1e3a8a] sm:ml-auto">
            {next.short} <ArrowRight size={16} />
          </Link>
        ) : <span />}
      </div>
    </main>
  );
}
