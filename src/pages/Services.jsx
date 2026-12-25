import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BadgeCheck, Code2, Headset, Receipt,
  Search, ShieldCheck, Stethoscope, TrendingUp, Wallet,
} from 'lucide-react';
import Seo from '../components/Seo';
import { services } from '../data/services';

const flow = [
  { n: '01', t: 'Capture' },
  { n: '02', t: 'Code' },
  { n: '03', t: 'Submit' },
  { n: '04', t: 'Post' },
];

const serviceIcons = {
  'medical-billing': Receipt,
  'revenue-cycle-management': TrendingUp,
  'virtual-medical-assistant': Stethoscope,
  'medical-coding': Code2,
  'payment-posting': Wallet,
  'virtual-receptionist': Headset,
  'healthcare-seo': Search,
  credentialing: ShieldCheck,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Services | DevMedSynx',
  url: 'https://devmedsynx.com/services',
  description: 'Medical billing, coding, payment posting, credentialing, virtual staffing, and healthcare SEO for specialty practices.',
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: services.length,
    itemListElement: services.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
    })),
  },
};

export default function Services() {
  return (
    <main className="bg-[#f7f9fb] text-[#191c1e] min-h-screen antialiased">
      <Seo
        title="Medical Billing & RCM Services | DevMedSynx"
        description="DevMedSynx provides medical billing, revenue cycle management, coding, payment posting, credentialing, virtual medical staffing and healthcare SEO for specialty practices."
        path="/services"
        jsonLd={jsonLd}
      />

      <section className="relative overflow-hidden pt-28 pb-10 md:pb-12">
        <div className="relative max-w-[1440px] mx-auto px-4 md:px-10 grid md:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="max-w-3xl md:col-span-6">
            <p className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-4">
              Services
            </p>
            <h1 className="text-[34px] leading-10 md:text-[48px] md:leading-[56px] font-semibold tracking-tight text-[#00236f] mb-4">
              Eight services.
              <br className="hidden sm:block" /> One revenue cycle.
            </h1>
            <span className="hero-ink block h-[2px] bg-[#1e3a8a] mb-5" />
            <p className="text-[17px] leading-7 text-[#515f74] max-w-xl mb-6">
              Billing, revenue cycle management, coding, posting, credentialing, and virtual front-desk support. Each line has its own team.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact#audit-form"
                className="inline-flex items-center gap-2 bg-[#1e3a8a] text-white px-5 py-2.5 rounded-lg text-sm font-semibold btn-glow"
              >
                Request a practice audit <ArrowRight size={16} />
              </Link>
              <a href="#all-services" className="text-sm font-semibold text-[#00236f] hover:text-[#1e3a8a]">
                Browse the list
              </a>
            </div>
            <ol className="relative mt-10 max-w-2xl grid grid-cols-4 gap-2">
              <div className="absolute top-5 left-[12%] right-[12%] h-px bg-[#c5c5d3]/55 overflow-hidden pointer-events-none" aria-hidden="true">
                <div className="claim-beam h-full w-16 bg-[#1e3a8a]" />
              </div>
              {flow.map((step, i) => (
                <li key={step.t} className="relative flex flex-col items-center text-center">
                  <span className={`claim-node claim-node-${i + 1} w-10 h-10 rounded-full bg-white border border-[#c5c5d3] text-[#1e3a8a] text-[11px] font-bold flex items-center justify-center mb-2`}>
                    {step.n}
                  </span>
                  <span className="text-[13px] font-semibold text-[#00236f]">{step.t}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="hidden md:block md:col-span-6 relative">
            <div className="absolute inset-0 bg-[#00236f]/5 rounded-[2rem] blur-3xl transform translate-x-4 translate-y-4"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-[#1e3a8a]/20 to-[#22d3ee]/20 rounded-full blur-[80px] -z-10 animate-pulse"></div>
            <div className="relative rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 hover:shadow-blue-900/20">
              <img loading="eager" fetchPriority="high" decoding="async"
                src="/services-hero.webp"
                alt="Medical billing and healthcare professionals collaborating"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00236f]/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#1e3a8a]/10 flex items-center justify-center shrink-0">
                    <ShieldCheck size={24} className="text-[#1e3a8a]" />
                  </div>
                  <div>
                    <p className="text-[#00236f] font-bold text-sm">Certified Experts</p>
                    <p className="text-[#515f74] text-xs">Dedicated teams for every service line</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 h-px bg-[#c5c5d3]/40" />
      </section>

      <section id="all-services" className="scroll-mt-24 pt-12 md:pt-16 pb-16 md:pb-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div className="mb-6">
            <p className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">All services</p>
            <h2 className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-semibold text-[#00236f] mb-3">
              Pick a line of work, then we staff it
            </h2>
            <p className="text-[#515f74] leading-7 max-w-2xl">
              Open a line of work to see how that desk runs, what we own, and how a week looks.
            </p>
          </div>

          <div className="grid lg:grid-cols-[280px_1fr] gap-5 items-start">
            <nav
              aria-label="Services"
              className="bg-white rounded-xl border border-[#c5c5d3]/40 overflow-hidden ambient-shadow"
            >
              <Link
                to="/services"
                className="block px-5 py-4 text-[15px] font-semibold text-[#00236f] bg-[#eff6ff] border-b border-[#c5c5d3]/40"
              >
                All Services
              </Link>
              {services.map((item, i) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className={`block px-5 py-4 text-[15px] text-[#334155] hover:text-[#00236f] hover:bg-[#00236f]/5 transition-colors ${i !== services.length - 1 ? 'border-b border-[#c5c5d3]/40' : ''}`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="bg-white rounded-xl border border-[#c5c5d3]/40 overflow-hidden ambient-shadow">
              {services.map((item, i) => {
                const Icon = serviceIcons[item.slug];
                return (
                  <article
                    key={item.slug}
                    id={item.slug}
                    className={`scroll-mt-24 px-5 py-5 flex gap-4 ${i !== services.length - 1 ? 'border-b border-[#c5c5d3]/40' : ''}`}
                  >
                    <span className="w-10 h-10 shrink-0 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center">
                      <Icon size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[16px] font-semibold text-[#00236f] mb-1">{item.name}</h3>
                      <p className="text-[14px] leading-6 text-[#515f74] mb-2">{item.blurb}</p>
                      <Link to={`/services/${item.slug}`} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1e3a8a] hover:text-[#00236f]">
                        Open page <ArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-sm text-[#515f74] flex items-center gap-2">
            <BadgeCheck size={16} className="text-[#1e3a8a]" />
            HIPAA compliant handling on every service listed.
          </p>
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div className="bg-[#00236f] rounded-xl px-6 md:px-12 py-12 md:py-16 text-center text-white relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
            <div className="relative z-10">
              <p className="text-white/70 font-bold text-sm uppercase tracking-widest mb-3">Let&apos;s Work Together</p>
              <h2 className="text-[28px] leading-9 md:text-[36px] md:leading-[44px] font-semibold mb-4">
                Not sure which service you need first?
              </h2>
              <p className="text-white/80 max-w-2xl mx-auto mb-8">
                Send your current billing model and staffing mix. A specialist will scope the work and reply within one business day.
              </p>
              <Link
                to="/contact#audit-form"
                className="inline-flex items-center gap-2 bg-white text-[#1e3a8a] px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#eff6ff] transition-colors"
              >
                Request a Practice Assessment
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
