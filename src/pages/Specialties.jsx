import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight, BadgeCheck, Bone, Brain, HeartPulse, Hospital, Scan, ScanSearch, Stethoscope, Users, ShieldCheck,
} from 'lucide-react';
import Seo from '../components/Seo';
import SpecialtiesHeroScene from '../components/SpecialtiesHeroScene';
import { specialties, specialtyGroups } from '../data/specialties';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const fadeScale = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

const view = { once: true, amount: 0.12 };

const categoryAnchor = (name) =>
  name.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const cycleNames = ['Cardiology', 'Orthopedics', 'Pediatrics', 'Dermatology', 'Radiology', 'Psychiatry'];
const cycleIcons = [HeartPulse, Bone, Stethoscope, Scan, ScanSearch, Brain];

const categoryIcons = {
  'Primary Care': Stethoscope,
  Surgical: Bone,
  'Medical Specialties': HeartPulse,
  "Women's Health": Users,
  'Behavioral Health': Brain,
  'Hospital & Diagnostics': Hospital,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Specialties | DevMedSynx',
  url: 'https://devmedsynx.com/specialties',
  description: 'Specialty medical billing and coding for 23 practice types, from cardiology to mental health counseling.',
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: specialties.length,
    itemListElement: specialties.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: `https://devmedsynx.com/specialties/${item.slug}`,
    })),
  },
};

export default function Specialties() {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const id = window.setInterval(() => {
      setCycle((n) => (n + 1) % cycleNames.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main className="bg-[#f7f9fb] text-[#191c1e] min-h-screen antialiased">
      <Seo
        title="Specialty Medical Billing for 23 Specialties | DevMedSynx"
        description="DevMedSynx provides specialty medical billing and coding for cardiology, orthopedics, pediatrics, mental health, radiology, dermatology, and 17 more practice types."
        path="/specialties"
        jsonLd={jsonLd}
      />

      <section className="relative overflow-hidden pt-28 pb-10 md:pb-12">
        <div className="relative max-w-[1440px] mx-auto px-4 md:px-10 grid md:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="max-w-3xl md:col-span-6">
            <p className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-4">
              Specialties
            </p>
            <h1 className="text-[34px] leading-10 md:text-[48px] md:leading-[56px] font-semibold tracking-tight text-[#00236f] mb-4">
              <span className="sr-only">Specialty medical billing and coding: </span>Coded for{' '}
              <span className="inline-block min-w-[13ch] text-[#1e3a8a]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={cycleNames[cycle]}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block"
                  >
                    {cycleNames[cycle]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>
            <span className="hero-ink block h-[2px] bg-[#1e3a8a] mb-5" />
            <p className="text-[17px] leading-7 text-[#515f74] max-w-xl mb-6">
              CPT, ICD-10, and payer edits matched to how each specialty documents. Twenty-three practice types, one coding desk.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact#audit-form"
                className="inline-flex items-center gap-2 bg-[#1e3a8a] text-white px-5 py-2.5 rounded-lg text-sm font-semibold btn-glow"
              >
                Request a specialty audit <ArrowRight size={16} />
              </Link>
              <a href="#all-specialties" className="text-sm font-semibold text-[#00236f] hover:text-[#1e3a8a]">
                View the directory
              </a>
            </div>
          </div>
          <div className="hidden md:block md:col-span-6">
            <SpecialtiesHeroScene Icon={cycleIcons[cycle]} name={cycleNames[cycle]} />
          </div>
        </div>
        <div className="mt-10 border-y border-[#c5c5d3]/40 bg-white overflow-hidden">
          <div className="page-marquee py-3 gap-2 px-2">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex items-center gap-2 pr-2">
                {specialties.map((item) => (
                  <li key={`${copy}-${item.slug}`}>
                    <Link
                      to={`/specialties/${item.slug}`}
                      className="shrink-0 inline-flex px-3 py-1.5 rounded-lg bg-[#f7f9fb] border border-[#c5c5d3]/45 text-[13px] text-[#00236f] hover:border-[#1e3a8a]/40 hover:bg-[#eff6ff]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white relative">
        <div className="absolute inset-0 bg-grid-slate-100/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.5))]"></div>
        <div className="relative max-w-[1440px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">The Advantage</p>
            <h2 className="text-[28px] md:text-[36px] font-semibold text-[#00236f] leading-tight mb-4">
              Why Specialty-Specific Coding Matters
            </h2>
            <p className="text-[#515f74] text-lg">
              Generic billing teams miss the nuances of specialized care. We align dedicated experts to your specific practice type to maximize revenue capture.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: ShieldCheck, 
                title: "Reduced Denials", 
                desc: "We understand the specific payer edits and medical necessity rules for your specialty, catching errors before submission." 
              },
              { 
                icon: ArrowRight, 
                title: "Optimized Coding", 
                desc: "From complex surgical modifiers to behavioral health time-based codes, our certified coders ensure nothing is left on the table." 
              },
              { 
                icon: HeartPulse, 
                title: "Faster Cash Flow", 
                desc: "Clean claims mean faster adjudications. By speaking your specialty's exact clinical language, we reduce A/R days significantly." 
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-[#f7f9fb] rounded-2xl p-8 border border-[#c5c5d3]/40 hover:shadow-lg hover:border-[#1e3a8a]/30 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center mb-6">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#00236f] mb-3">{feature.title}</h3>
                <p className="text-[#515f74] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="all-specialties" className="scroll-mt-24 pt-12 md:pt-16 pb-16 md:pb-20 bg-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div className="mb-5">
            <p className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">All specialties</p>
            <h2 className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-semibold text-[#00236f] mb-3">
              Grouped by how practices actually operate
            </h2>
            <p className="text-[#515f74] leading-7 max-w-2xl">
              Each specialty has its own coding, global periods, and payer edits. Open a page to see codes, denials, and how that desk runs.
            </p>
          </div>

            <nav aria-label="Specialty categories" className="flex flex-wrap gap-2 mb-4">
              {specialtyGroups.map((group) => (
                <a
                  key={group.category}
                  href={`#${categoryAnchor(group.category)}`}
                  className="inline-flex items-center gap-2 bg-white border border-[#c5c5d3]/50 text-[#00236f] pl-2.5 pr-3 py-1.5 rounded-lg text-[13px] font-medium hover:border-[#1e3a8a]/50 hover:bg-[#eff6ff] transition-colors"
                >
                  <span className="min-w-[1.4rem] h-5 px-1 rounded-md bg-[#eff6ff] text-[#1e3a8a] text-[11px] font-semibold flex items-center justify-center">
                    {group.items.length}
                  </span>
                  {group.category}
                </a>
              ))}
            </nav>

            <div className="bg-white rounded-xl border border-[#c5c5d3]/40 overflow-hidden ambient-shadow">
              {specialtyGroups.map((group, gi) => {
                const Icon = categoryIcons[group.category];
                return (
                  <article
                    key={group.category}
                    id={categoryAnchor(group.category)}
                    className={`grid md:grid-cols-[minmax(240px,280px)_1fr] scroll-mt-24 ${gi !== specialtyGroups.length - 1 ? 'border-b border-[#c5c5d3]/40' : ''}`}
                  >
                    <div className="bg-[#eff6ff] px-5 py-4 flex items-center gap-3 md:border-r border-b md:border-b-0 border-[#c5c5d3]/40">
                      <span className="w-9 h-9 shrink-0 rounded-lg bg-white text-[#1e3a8a] flex items-center justify-center border border-[#c5c5d3]/40">
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[#00236f] font-semibold leading-5 md:whitespace-nowrap">{group.category}</p>
                        <p className="text-[12px] text-[#757682] mt-0.5">{group.items.length} specialties</p>
                      </div>
                    </div>
                    <ul className="p-4 md:px-5 md:py-4 flex flex-wrap gap-2 content-center">
                      {group.items.map((item) => (
                        <li key={item.slug}>
                          <Link
                            to={`/specialties/${item.slug}`}
                            className="inline-flex items-center px-3.5 py-2 rounded-lg bg-[#f7f9fb] border border-[#c5c5d3]/45 text-[14px] leading-5 text-[#191c1e] hover:border-[#1e3a8a]/40 hover:bg-[#eff6ff] hover:text-[#00236f] transition-colors"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-[#515f74] flex items-center gap-2">
              <BadgeCheck size={16} className="text-[#1e3a8a]" />
              HIPAA compliant coding and claims for each specialty listed.
            </p>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={view}
            variants={stagger}
            className="bg-[#00236f] rounded-xl px-6 md:px-12 py-12 md:py-16 text-center text-white relative overflow-hidden"
          >
            <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
            <div className="relative z-10">
              <motion.p variants={fadeUp} className="text-white/70 font-bold text-sm uppercase tracking-widest mb-3">Let&apos;s Work Together</motion.p>
              <motion.h2 variants={fadeUp} className="text-[28px] leading-9 md:text-[36px] md:leading-[44px] font-semibold mb-4">
                Not sure we cover your mix?
              </motion.h2>
              <motion.p variants={fadeUp} className="text-white/80 max-w-2xl mx-auto mb-8">
                Send your specialty list and current billing model. A specialist will scope coding, denials, and A/R and reply within one business day.
              </motion.p>
              <motion.div variants={fadeScale}>
                <Link
                  to="/contact#audit-form"
                  className="inline-flex items-center gap-2 bg-white text-[#1e3a8a] px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#eff6ff] transition-colors"
                >
                  Request a Practice Assessment
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
