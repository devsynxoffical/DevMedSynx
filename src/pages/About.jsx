import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity, ArrowRight, BadgeCheck, Brain, Building2, Check, ClipboardPlus, FileCheck2,
  HeartPulse, Hospital, Lock, Plug, ScanSearch, ShieldCheck, Stethoscope,
  Users, Video, Workflow, PenLine, Database, LineChart, UserRound,
} from 'lucide-react';
import Seo from '../components/Seo';
import WhoWeAreScene from '../components/WhoWeAreScene';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const fadeScale = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};

const staggerFast = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const view = { once: true, amount: 0.22, margin: '0px 0px -48px 0px' };

const team = [
  { src: '/team-1.webp', alt: 'Physician revenue advisor', role: 'Revenue advisor' },
  { src: '/team-2.webp', alt: 'Medical coding specialist', role: 'Certified coder' },
  { src: '/team-3.webp', alt: 'Clinical operations lead', role: 'Clinical ops' },
  { src: '/team-4.webp', alt: 'Denial analyst', role: 'Denial analyst' },
];

const ticker = [
  { icon: HeartPulse, n: '+32.4%', l: 'Revenue Lift' },
  { icon: ShieldCheck, n: '99.2%', l: 'Clean Rate' },
  { icon: Activity, n: '22 days', l: 'Avg AR Days' },
  { icon: Hospital, n: '500+', l: 'Active Practices' },
  { icon: ClipboardPlus, n: '1.2M+', l: 'Claims Processed' },
  { icon: FileCheck2, n: '99.2%', l: 'Target Clean Rate' },
  { icon: BadgeCheck, n: '15+ Yrs', l: 'Leadership Exp.' },
  { icon: Users, n: '2,500+', l: 'Active Providers' },
];

const capabilities = [
  { icon: Hospital, t: 'Payer operations & systems' },
  { icon: Brain, t: 'Clinical informatics' },
  { icon: ClipboardPlus, t: 'Medical coding standards' },
  { icon: ShieldCheck, t: 'Compliance & auditing' },
];

const certs = ['CPC', 'CCS', 'RHIA', 'CPC-H'];

const services = [
  { icon: ClipboardPlus, t: 'Medical billing & coding' },
  { icon: FileCheck2, t: 'Claims submission & lifecycle' },
  { icon: ScanSearch, t: 'Denial analysis & resolution' },
  { icon: LineChart, t: 'Payment posting & analytics' },
];

const audiences = [
  { icon: UserRound, t: 'Independent physicians & groups' },
  { icon: Stethoscope, t: 'Specialty clinics & outpatient' },
  { icon: Building2, t: 'Multi-provider organizations' },
  { icon: Video, t: 'Telehealth providers' },
];

const objectives = [
  { icon: HeartPulse, t: 'Revenue Recovery', d: 'Reduce claim denials and structural payment delays.' },
  { icon: Activity, t: 'Operational Visibility', d: 'Improve real-time revenue cycle transparency.' },
  { icon: ShieldCheck, t: 'Compliance Integrity', d: 'Strengthen auditing and coding standards.' },
];

const steps = [
  { n: '1', icon: ScanSearch, t: 'Assessment', d: 'Evaluate workflows, payer mix, and structural challenges.' },
  { n: '2', icon: PenLine, t: 'Customization', d: 'Design tailored solutions for your specific specialty.' },
  { n: '3', icon: Plug, t: 'Integration', d: 'Seamless deployment within your existing EHR platforms.' },
  { n: '4', icon: Workflow, t: 'Execution', d: 'Daily revenue cycle management with technical precision.' },
  { n: '5', icon: LineChart, t: 'Optimization', d: 'Algorithmic refinement to maximize practice outcomes.' },
];

const tech = [
  { icon: Database, t: 'EHR integration' },
  { icon: Activity, t: 'Real-time reporting' },
  { icon: Workflow, t: 'Workflow automation' },
];

const security = [
  { icon: FileCheck2, t: 'Business Associate Agreements' },
  { icon: Lock, t: 'Least-privilege access' },
  { icon: ScanSearch, t: 'Audit trails & monitoring' },
];

const vision = [
  { icon: Stethoscope, t: 'Simplifying revenue operations' },
  { icon: LineChart, t: 'Increasing financial transparency' },
  { icon: ShieldCheck, t: 'Strengthening compliance' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About DevMedSynx',
  url: 'https://devmedsynx.com/about',
  description: 'DevMedSynx is a healthcare revenue operations engine built to help modern practices operate with clarity, efficiency, and clinical confidence.',
  mainEntity: { '@id': 'https://devmedsynx.com/#org' },
};

export default function About() {
  return (
    <main className="bg-[#f7f9fb] text-[#191c1e] min-h-screen antialiased">
      <Seo
        title="About DevMedSynx | Healthcare Revenue Operations"
        description="DevMedSynx is a HIPAA compliant medical billing and revenue cycle management company helping US specialty practices get paid faster with fewer denials."
        path="/about"
        jsonLd={jsonLd}
      />

      <section className="relative overflow-hidden bg-[#00236f] text-white">
        <svg className="absolute left-0 right-0 bottom-24 w-full h-16 opacity-20 pointer-events-none" viewBox="0 0 1200 80" fill="none" aria-hidden="true">
          <path className="ecg-line" d="M0 40 H120 L150 40 L170 12 L190 68 L210 40 H360 L390 40 L410 18 L430 62 L450 40 H600 L630 40 L650 10 L670 70 L690 40 H840 L870 40 L890 16 L910 64 L930 40 H1200" stroke="white" strokeWidth="2" />
        </svg>
        <div className="relative max-w-[1440px] mx-auto px-4 md:px-10 pt-28 pb-16 md:pb-20 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div initial="hidden" animate="show" variants={stagger} className="lg:col-span-5">
            <motion.span variants={fadeUp} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-3 py-1.5 rounded-lg text-[12px] font-semibold uppercase tracking-wider mb-5">
              <Stethoscope size={14} /> The Architecture of Precision
            </motion.span>
            <motion.h1 variants={fadeUp} className="text-[32px] leading-10 md:text-[42px] md:leading-[50px] font-semibold tracking-tight mb-4">
              Making Healthcare Revenue Clear, Compliant and Scalable
            </motion.h1>
            <motion.p variants={fadeUp} className="text-[17px] leading-7 text-white/80 mb-6">
              DevMedSynx is a healthcare revenue operations engine built to help modern practices operate with clarity, efficiency, and clinical confidence.
            </motion.p>
            <motion.div variants={staggerFast} className="flex flex-wrap gap-2 mb-7">
              {certs.map((c) => (
                <motion.span variants={fadeScale} key={c} className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-[12px] font-bold px-2.5 py-1 rounded-lg">
                  <BadgeCheck size={13} /> {c}
                </motion.span>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className="flex -space-x-3">
                {team.map((m) => (
                  <img loading="lazy" decoding="async"
                    key={m.alt}
                    src={m.src}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#00236f] hover:scale-110 hover:z-10 transition-transform"
                  />
                ))}
              </div>
              <p className="text-sm font-semibold text-white/90">Trusted by 500+ Providers</p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <Link
                to="/contact#audit-form"
                className="inline-flex items-center gap-2 bg-white text-[#1e3a8a] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#eff6ff] transition-colors"
              >
                Request a Practice Assessment <ArrowRight size={16} />
              </Link>
              <a
                href="#who-we-are"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Meet the specialists
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-7 relative h-[340px] md:h-[460px]"
          >
            <div className="absolute inset-y-0 right-0 left-10 md:left-16 rounded-xl overflow-hidden border border-white/10">
              <img loading="eager" fetchPriority="high" decoding="async"
                src="/about/hero-office.webp"
                alt="Clinician reviewing charts at a billing workstation"
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>
            <div className="absolute left-0 bottom-4 w-[46%] h-[52%] rounded-xl overflow-hidden border-[5px] border-[#00236f] shadow-2xl hidden sm:block">
              <img loading="lazy" decoding="async"
                src="/about/hero-stethoscope.webp"
                alt="Stethoscope on a medical form beside a laptop"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="absolute top-3 right-3 w-[88px] h-[88px] md:w-[112px] md:h-[112px] rounded-full overflow-hidden border-[4px] border-white shadow-2xl">
              <img loading="lazy" decoding="async"
                src="/about/hero-stethoscope.webp"
                alt=""
                className="w-full h-full object-cover object-[18%_42%]"
              />
            </div>
            <div className="absolute top-[108px] md:top-[132px] right-3 flex items-center gap-2 bg-white text-[#00236f] px-3 py-1.5 rounded-lg shadow-lg">
              <HeartPulse size={14} className="text-[#1e3a8a]" />
              <span className="text-[11px] font-semibold">HIPAA operational</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-4 overflow-hidden border-b border-[#c5c5d3]/40">
        <div className="about-marquee">
          {[...ticker, ...ticker].map((item, i) => (
            <div key={`${item.l}-${i}`} className="flex items-center gap-3 px-8 text-[#00236f] shrink-0">
              <item.icon size={18} className="text-[#1e3a8a]" />
              <span className="font-bold">{item.n}</span>
              <span className="text-[#515f74] text-sm uppercase tracking-wider">{item.l}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="who-we-are" className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={stagger} className="lg:col-span-6">
            <motion.p variants={fadeLeft} className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">Who We Are</motion.p>
            <motion.h2 variants={fadeUp} className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-semibold text-[#00236f] mb-4">
              Healthcare Revenue Experts with Technical Depth
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#515f74] text-[16px] leading-7 mb-6">
              DevMedSynx is powered by a multidisciplinary team of revenue cycle specialists, certified medical coders, denial analysts, and healthcare technology professionals. We function as a seamless extension of your practice.
            </motion.p>
            <motion.div variants={staggerFast} className="grid sm:grid-cols-2 gap-3 mb-6">
              {capabilities.map((item) => (
                <motion.div
                  variants={fadeScale}
                  key={item.t}
                  className="group flex items-center gap-3 bg-white border border-[#c5c5d3]/40 rounded-xl p-3 hover:border-[#1e3a8a]/40 hover:bg-[#eff6ff] transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center group-hover:bg-[#00236f] group-hover:text-white transition-colors">
                    <item.icon size={18} />
                  </span>
                  <span className="text-sm font-semibold text-[#00236f]">{item.t}</span>
                </motion.div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="bg-[#eff6ff] border border-[#c5c5d3]/40 rounded-xl p-4">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#1e3a8a] mb-2">Industry Certified</p>
              <p className="text-[#515f74] text-sm mb-3">Our team holds CPC, CCS, RHIA, and CPC-H.</p>
              <div className="flex flex-wrap gap-2">
                {certs.map((c) => (
                  <span key={c} className="inline-flex items-center gap-1.5 bg-white border border-[#c5c5d3]/50 text-[#00236f] text-[12px] font-bold px-3 py-1.5 rounded-lg">
                    <BadgeCheck size={14} className="text-[#1e3a8a]" /> {c}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={view} variants={fadeUp} className="lg:col-span-6 relative">
            <div className="relative h-[360px] md:h-[440px]">
              <WhoWeAreScene />
            </div>
            <div className="absolute bottom-5 left-5 bg-white rounded-xl border border-[#c5c5d3]/40 px-5 py-4 ambient-shadow">
              <p className="text-[28px] font-bold text-[#00236f] leading-none">10+</p>
              <p className="text-[12px] uppercase tracking-wider text-[#515f74] font-semibold mt-1">Years of combined exp.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 grid md:grid-cols-2 gap-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={view}
            variants={stagger}
            className="bg-[#00236f] rounded-xl p-8 text-white"
          >
            <motion.p variants={fadeUp} className="text-white/70 font-bold text-sm uppercase tracking-widest mb-3">What We Do</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl font-semibold mb-3">End-to-End Revenue Cycle</motion.h2>
            <motion.p variants={fadeUp} className="text-white/80 mb-6">DevMedSynx delivers comprehensive solutions across the entire revenue cycle, including:</motion.p>
            <motion.ul variants={staggerFast} className="space-y-3">
              {services.map((item) => (
                <motion.li variants={fadeLeft} key={item.t} className="flex items-center gap-3 group">
                  <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#00236f] transition-colors">
                    <item.icon size={16} />
                  </span>
                  <span className="font-medium">{item.t}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={view}
            variants={stagger}
            className="bg-white rounded-xl border border-[#c5c5d3]/40 p-8 ambient-shadow"
          >
            <motion.p variants={fadeUp} className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">Who We Support</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl font-semibold text-[#00236f] mb-3">Flexible Solutions for Practices</motion.h2>
            <motion.p variants={fadeUp} className="text-[#515f74] mb-6">We work with a wide range of healthcare providers, including:</motion.p>
            <motion.div variants={staggerFast} className="grid sm:grid-cols-2 gap-3">
              {audiences.map((item) => (
                <motion.div
                  variants={fadeScale}
                  key={item.t}
                  className="group rounded-xl border border-[#c5c5d3]/40 p-4 hover:border-[#1e3a8a]/40 hover:bg-[#eff6ff] hover-lift"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center mb-3 group-hover:bg-[#00236f] group-hover:text-white transition-colors">
                    <item.icon size={18} />
                  </span>
                  <p className="text-sm font-semibold text-[#00236f]">{item.t}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#eff6ff] py-16 md:py-24">
        <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
        <div className="relative max-w-[1440px] mx-auto px-4 md:px-10">
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={stagger} className="text-center max-w-3xl mx-auto mb-12">
            <motion.p variants={fadeUp} className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">Strategic Purpose</motion.p>
            <motion.h2 variants={fadeUp} className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-semibold text-[#00236f] mb-5">
              Bringing Clarity to Revenue Operations
            </motion.h2>
            <motion.blockquote variants={fadeScale} className="relative bg-white border border-[#c5c5d3]/40 rounded-xl px-8 py-8 ambient-shadow">
              <Stethoscope className="mx-auto mb-3 text-[#1e3a8a]" size={28} />
              <p className="text-lg md:text-xl text-[#00236f] font-medium leading-8">
                To make healthcare revenue operations more transparent, efficient, and aligned with clinical priorities.
              </p>
            </motion.blockquote>
          </motion.div>

          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={view}
            variants={fadeUp}
            className="text-center text-[12px] font-semibold uppercase tracking-wider text-[#757682] mb-5"
          >
            Core Objectives
          </motion.p>
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={staggerFast} className="grid md:grid-cols-3 gap-5 mb-10">
            {objectives.map((item) => (
              <motion.article
                key={item.t}
                variants={fadeScale}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-xl border border-[#c5c5d3]/40 p-6 ambient-shadow hover:border-[#1e3a8a]/40 hover:shadow-[0_12px_32px_rgba(30,58,138,0.14)]"
              >
                <span className="w-12 h-12 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center mb-4 group-hover:bg-[#00236f] group-hover:text-white transition-colors">
                  <item.icon size={22} />
                </span>
                <h3 className="text-lg font-semibold text-[#00236f] mb-2">{item.t}</h3>
                <p className="text-[#515f74] text-[15px] leading-6">{item.d}</p>
              </motion.article>
            ))}
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={view} variants={staggerFast} className="grid md:grid-cols-2 gap-5">
            <motion.div variants={fadeScale} className="bg-white rounded-xl border border-[#c5c5d3]/40 p-6">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#1e3a8a] mb-2">Our Philosophy</p>
              <p className="text-[#515f74] leading-7">
                We believe revenue operations should never feel like a black box. You deserve to understand, trust, and control your financial systems.
              </p>
            </motion.div>
            <motion.div variants={fadeScale} className="bg-[#00236f] rounded-xl p-6 text-white flex flex-col justify-center">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-white/70 mb-2">The DevMedSynx Promise</p>
              <p className="text-xl font-semibold">Clarity. Efficiency. Trust.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={stagger} className="text-center mb-12">
            <motion.p variants={fadeUp} className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">Standard Operating Procedure</motion.p>
            <motion.h2 variants={fadeUp} className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-semibold text-[#00236f] mb-3">
              Structured, Data-Driven Process
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#515f74] max-w-2xl mx-auto">
              Our process is engineered to deliver measurable revenue outcomes while integrating flawlessly with your clinical operations.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={staggerFast} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map((step) => (
              <motion.article
                key={step.t}
                variants={fadeScale}
                className="group relative bg-white rounded-xl border border-[#c5c5d3]/40 p-5 hover-lift hover:border-[#1e3a8a]/40"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="w-11 h-11 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center group-hover:bg-[#00236f] group-hover:text-white transition-colors">
                    <step.icon size={20} />
                  </span>
                  <span className="text-[13px] font-bold tracking-widest text-[#1e3a8a]/50">{step.n}</span>
                </div>
                <h3 className="font-semibold text-[#00236f] mb-2">{step.t}</h3>
                <p className="text-[14px] leading-6 text-[#515f74]">{step.d}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative bg-med-plus py-16 md:py-24">
        <div className="relative max-w-[1440px] mx-auto px-4 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={stagger} className="lg:col-span-5">
            <motion.p variants={fadeLeft} className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">Technology & Integration</motion.p>
            <motion.h2 variants={fadeUp} className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-semibold text-[#00236f] mb-4">
              Built Around Your Systems
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#515f74] leading-7">
              DevMedSynx integrates with leading healthcare platforms. Whether using enterprise systems or mid-market EHRs, we ensure smooth data flow.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={staggerFast} className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            {tech.map((item) => (
              <motion.div
                key={item.t}
                variants={fadeScale}
                className="group bg-white rounded-xl border border-[#c5c5d3]/40 p-6 text-center hover-lift hover:border-[#1e3a8a]/40"
              >
                <span className="w-12 h-12 mx-auto rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center mb-4 group-hover:bg-[#00236f] group-hover:text-white transition-colors">
                  <item.icon size={22} />
                </span>
                <p className="font-semibold text-[#00236f]">{item.t}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-[#00236f] py-16 md:py-24 text-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={stagger} className="lg:col-span-5">
            <motion.p variants={fadeLeft} className="text-white/70 font-bold text-sm uppercase tracking-widest mb-3">Security</motion.p>
            <motion.h2 variants={fadeUp} className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-semibold mb-4">
              HIPAA is Operational, Not Optional
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/80 leading-7">
              We treat compliance as a core operational responsibility. We work closely with your organization to ensure patient data remains protected.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={staggerFast} className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            {security.map((item) => (
              <motion.div
                variants={fadeScale}
                key={item.t}
                className="group rounded-xl border border-white/15 bg-white/5 p-5 hover:bg-white hover:text-[#00236f] transition-colors"
              >
                <item.icon size={22} className="mb-3" />
                <p className="font-semibold text-sm leading-5">{item.t}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={stagger} className="lg:col-span-6">
            <motion.p variants={fadeLeft} className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">Our Impact</motion.p>
            <motion.h2 variants={fadeUp} className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-semibold text-[#00236f] mb-4">
              Proven Support Across Organizations
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#515f74] leading-7 mb-8">
              We measure success by improved collections, reduced denials, faster reimbursements, and stronger operational control for our clients.
            </motion.p>
            <motion.div variants={staggerFast} className="grid grid-cols-2 gap-4">
              <motion.div variants={fadeScale} className="rounded-xl border border-[#c5c5d3]/40 bg-white p-6 hover-lift">
                <Hospital className="text-[#1e3a8a] mb-3" size={22} />
                <p className="text-3xl font-bold text-[#00236f]">100s</p>
                <p className="text-[12px] uppercase tracking-wider text-[#757682] font-semibold mt-1">Providers Supported</p>
              </motion.div>
              <motion.div variants={fadeScale} className="rounded-xl border border-[#c5c5d3]/40 bg-white p-6 hover-lift">
                <ClipboardPlus className="text-[#1e3a8a] mb-3" size={22} />
                <p className="text-3xl font-bold text-[#00236f]">Mil+</p>
                <p className="text-[12px] uppercase tracking-wider text-[#757682] font-semibold mt-1">Claims Processed</p>
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={view}
            variants={fadeScale}
            className="lg:col-span-6 rounded-xl overflow-hidden border border-[#c5c5d3]/40 h-[300px] md:h-[380px]"
          >
            <img loading="lazy" decoding="async"
              src="/about/impact-billing.webp"
              alt="Specialist calculating claims and documenting billing work"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-[#eff6ff] py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 md:px-10 text-center">
          <motion.div initial="hidden" whileInView="show" viewport={view} variants={stagger}>
            <motion.p variants={fadeUp} className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">Our Vision</motion.p>
            <motion.h2 variants={fadeUp} className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-semibold text-[#00236f] mb-4">
              A Better Operational Future
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[#515f74] leading-7 mb-8">
              We believe healthcare providers should never be overwhelmed by administrative complexity. The future of healthcare depends on systems that support, not hinder, clinical excellence.
            </motion.p>
            <motion.p variants={fadeUp} className="text-sm font-semibold text-[#00236f] mb-5">DevMedSynx is committed to building that future by:</motion.p>
            <motion.ul variants={staggerFast} className="space-y-3 text-left max-w-md mx-auto">
              {vision.map((item) => (
                <motion.li variants={fadeLeft} key={item.t} className="flex items-center gap-3 bg-white border border-[#c5c5d3]/40 rounded-xl px-4 py-3 hover:border-[#1e3a8a]/40 transition-colors">
                  <span className="w-9 h-9 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center">
                    <item.icon size={16} />
                  </span>
                  <span className="font-semibold text-[#00236f]">{item.t}</span>
                  <Check size={16} className="ml-auto text-[#1e3a8a]" />
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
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
                Simplify Your Revenue Operations
              </motion.h2>
              <motion.p variants={fadeUp} className="text-white/80 max-w-2xl mx-auto mb-8">
                If billing challenges, operational inefficiencies, or revenue uncertainty are holding your practice back, DevMedSynx is ready to help.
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
