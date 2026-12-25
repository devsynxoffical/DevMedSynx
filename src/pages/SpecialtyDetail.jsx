import React, { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, BadgeCheck, ChevronDown, ChevronRight, ClipboardList,
  FileCheck2, HeartPulse, Bone, Brain, Hospital, Scan, ScanSearch, ShieldCheck, Stethoscope,
  Users, CheckCircle2, AlertTriangle, AlertCircle
} from 'lucide-react';
import Seo from '../components/Seo';
import { getService, services } from '../data/services';
import { specialtyGuides } from '../data/guides';
import { Guide, LinkCloud } from '../components/GuideSection';
import {
  adjacentSpecialties, getSpecialty, specialtiesInCategory,
} from '../data/specialties';

const SITE = 'https://devmedsynx.com';

const categoryIcons = {
  'Primary Care': Stethoscope,
  Surgical: Bone,
  'Medical Specialties': HeartPulse,
  "Women's Health": Users,
  'Behavioral Health': Brain,
  'Hospital & Diagnostics': Hospital,
};

const categoryHero = {
  'Primary Care': 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200',
  Surgical: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1200',
  'Medical Specialties': 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1200',
  "Women's Health": 'https://images.unsplash.com/photo-1576091160399-11cbbe989951?q=80&w=1200',
  'Behavioral Health': 'https://images.unsplash.com/photo-1576091160550-2173ff9e5ee5?q=80&w=1200',
  'Hospital & Diagnostics': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200',
};

const featureIcons = [ClipboardList, FileCheck2, ScanSearch, Scan, ShieldCheck, HeartPulse];

const cardIn = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export default function SpecialtyDetail() {
  const { slug } = useParams();
  const spec = getSpecialty(slug);

  if (!spec) {
    return <Navigate to="/specialties" replace />;
  }

  const Icon = categoryIcons[spec.category] || Stethoscope;
  const heroImage = categoryHero[spec.category] || categoryHero['Primary Care'];
  const peers = specialtiesInCategory(spec.category);
  const { prev, next } = adjacentSpecialties(spec.slug);
  const featured = [...spec.focuses, ...spec.codes];
  const relatedServices = (spec.relatedServices || [])
    .map((itemSlug) => getService(itemSlug))
    .filter(Boolean);

  const jsonLd = useMemo(() => {
    const page = getSpecialty(slug);
    if (!page) return null;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MedicalWebPage',
          name: page.name,
          description: page.seoDescription,
          url: `${SITE}/specialties/${page.slug}`,
          about: { '@type': 'MedicalSpecialty', name: page.name },
          audience: { '@type': 'Physician' },
          publisher: { '@type': 'Organization', name: 'DevMedSynx', url: SITE },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Specialties', item: `${SITE}/specialties` },
            { '@type': 'ListItem', position: 3, name: page.name, item: `${SITE}/specialties/${page.slug}` },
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

  return (
    <main key={spec.slug} className="bg-[#f7f9fb] text-[#191c1e] min-h-screen antialiased">
      <Seo
        title={spec.seoTitle}
        description={spec.seoDescription}
        path={`/specialties/${spec.slug}`}
        jsonLd={jsonLd}
      />

      {/* MINIMAL HERO */}
      <section className="bg-gradient-to-r from-[#00236f] to-[#1e3a8a] text-white pt-36 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        
        <div className="relative max-w-[1200px] mx-auto px-4 md:px-8">
          <p className="text-sm text-gray-300 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} className="text-gray-400" />
            <Link to="/specialties" className="hover:text-white transition-colors">Specialties</Link>
            <span className="text-gray-400">/</span>
            <span className="text-white font-medium">{spec.short}</span>
          </p>
          <span className="inline-flex items-center gap-2 text-white/90 text-xs font-bold uppercase tracking-widest mb-4">
            <Icon size={14} className="text-[#bfdbfe]" />
            {spec.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
            {spec.h1}
          </h1>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl leading-relaxed">
            {spec.lede}
          </p>
        </div>
      </section>

      {/* PEER NAVIGATION BAR */}
      <section className="bg-white border-b border-gray-100 py-3 sticky top-16 z-30">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap py-1 scrollbar-thin">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mr-2">
              {spec.category} Mix:
            </span>
            {peers.map((item) => {
              const on = item.slug === spec.slug;
              return (
                <Link
                  key={item.slug}
                  to={`/specialties/${item.slug}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    on
                      ? 'bg-[#1e3a8a] text-white shadow-sm'
                      : 'bg-gray-50 border border-gray-100 text-gray-600 hover:bg-gray-100 hover:text-[#00236f]'
                  }`}
                >
                  {item.short}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORE INFO & CODES SECTION */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Clinical Focus */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-8 bg-[#1e3a8a] rounded-full" />
                <h2 className="text-2xl font-bold text-[#00236f]">Coding & Compliance Setup</h2>
              </div>
              {spec.intro.map((para, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-[#515f74]">
                  {para}
                </p>
              ))}
              <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center shrink-0">
                  <BadgeCheck size={20} />
                </div>
                <p className="text-sm font-semibold text-gray-500">
                  Full HIPAA-compliant auditing and charge-capture processes on every encounter.
                </p>
              </div>
            </div>

            {/* Coding focus details list */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#00236f]">Key Parameters We Track</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {featured.slice(0, 4).map((item, i) => {
                  const CardIcon = featureIcons[i] || ClipboardList;
                  return (
                    <div key={i} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                      <div className="w-10 h-10 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center mb-3">
                        <CardIcon size={20} />
                      </div>
                      <h4 className="font-bold text-[#00236f] text-sm mb-1">{item.t}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">{item.d}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Code Focus Bento & Action Card */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-[#00236f]">Target Codes & Audits</h3>
              <div className="space-y-3">
                {spec.codes.map((item, i) => (
                  <div key={i} className="flex justify-between items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-[#1e3a8a] text-white text-[11px] font-bold block w-max mb-1">
                        {item.t}
                      </span>
                      <p className="text-xs text-gray-500 leading-normal">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#00236f] to-[#1e3a8a] text-white rounded-2xl p-6 shadow-lg space-y-5">
              <h4 className="text-lg font-bold">Need a Specialized Practice Audit?</h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Send your payer details, documentation templates, and clinical volume. A senior specialty coder will review your setup and outline revenue opportunities.
              </p>
              <Link
                to="/contact#audit-form"
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#00236f] px-5 py-3 rounded-xl text-sm font-bold shadow-md hover:bg-gray-50 transition-colors"
              >
                Request Free Assessment
              </Link>
            </div>
          </aside>

        </div>
      </section>

      {/* MINIMAL DENIALS SECTION */}
      <section className="bg-white border-y border-gray-100 py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-1.5 h-8 bg-[#1e3a8a] rounded-full" />
            <h2 className="text-2xl font-bold text-[#00236f]">Common {spec.short} Denials We Audit</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {spec.denials.map((item, i) => (
              <div key={i} className="bg-gray-50 border-l-4 border-red-500 rounded-r-2xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center mb-4">
                    <AlertCircle size={20} />
                  </div>
                  <h3 className="font-bold text-[#00236f] text-base mb-2">{item.t}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {specialtyGuides[spec.slug] && (
        <section className="max-w-[1200px] mx-auto px-4 md:px-8 pt-4">
          <div className="max-w-3xl"><Guide guide={specialtyGuides[spec.slug]} /></div>
        </section>
      )}

      {/* FAQ SECTION */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 py-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1.5 h-8 bg-[#1e3a8a] rounded-full" />
          <h2 className="text-2xl font-bold text-[#00236f]">{spec.short} Billing FAQ</h2>
        </div>
        <div className="space-y-4">
          {spec.faqs.map((faq) => (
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
      </section>

      {/* RELATED SERVICES */}
      {relatedServices.length > 0 && (
        <section className="bg-white border-t border-gray-100 py-16">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-8 bg-[#1e3a8a] rounded-full" />
              <h2 className="text-2xl font-bold text-[#00236f]">Billing Desks to Support Your Practice</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedServices.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group bg-[#f7f9fb] border border-gray-100 rounded-2xl p-6 hover:shadow-md hover:border-[#1e3a8a]/20 transition-all"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] mb-2 block">{item.short}</span>
                  <h3 className="text-base font-bold text-[#00236f] group-hover:text-[#1e3a8a] mb-2 transition-colors">{item.name}</h3>
                  <p className="text-sm leading-relaxed text-gray-500">{item.blurb}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <LinkCloud
        title={`More ${spec.short.toLowerCase()} revenue cycle services`}
        items={services.map((sv) => ({ to: `/services/${sv.slug}`, label: sv.name }))}
      />

      {/* PREV/NEXT NAVIGATION */}
      <section className="py-8 bg-[#f7f9fb] border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex items-center justify-between">
          {prev ? (
            <Link to={`/specialties/${prev.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#00236f] hover:text-[#1e3a8a]">
              <ArrowLeft size={16} /> {prev.short}
            </Link>
          ) : <span />}
          {next ? (
            <Link to={`/specialties/${next.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#00236f] hover:text-[#1e3a8a] sm:ml-auto">
              {next.short} <ArrowRight size={16} />
            </Link>
          ) : <span />}
        </div>
      </section>
    </main>
  );
}
