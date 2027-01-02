import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BadgeCheck, BarChart3, Code2, FileSearch, Headset,
  LineChart, Lock, Plug, Receipt, Search, Send, ShieldCheck,
  Stethoscope, Wallet, Zap, Activity, Baby, Bone, Brain, HeartPulse, Hospital, Quote, ChevronDown, ChevronUp, Scan, Sparkles
} from 'lucide-react';
import Seo from '../components/Seo';

const ticker = [
  { n: '+32.4%', l: 'Revenue Lift' },
  { n: '99.2%', l: 'Clean Rate' },
  { n: '22 days', l: 'Avg AR Days' },
  { n: '500+', l: 'Active Practices' },
  { n: '1.2M+', l: 'Claims Processed' },
  { n: '99.2%', l: 'Target Clean Rate' },
  { n: '15+ Yrs', l: 'Leadership Exp.' },
  { n: '2,500+', l: 'Active Providers' },
];

const previewServices = [
  {
    n: '01',
    icon: Receipt,
    title: 'Medical Billing',
    desc: 'End-to-end claim lifecycle management with transparent AR ownership.',
    to: '/services#medical-billing',
  },
  {
    n: '02',
    icon: LineChart,
    title: 'Revenue Cycle Management',
    desc: 'Front-to-back revenue management, one accountable model for your operation.',
    to: '/services#revenue-cycle-management',
  },
  {
    n: '03',
    icon: Code2,
    title: 'Medical Coding',
    desc: 'Certified CPC/CCS coding with documentation-linked feedback to minimize risk.',
    to: '/services#medical-coding',
  },
  {
    n: '04',
    icon: Send,
    title: 'Claims Processing',
    desc: 'High-throughput electronic submission with real-time rejection cleanups.',
    to: '/services#claims-processing',
  },
  {
    n: '05',
    icon: FileSearch,
    title: 'Denial Management',
    desc: 'Advanced appeals and root-cause analysis to prevent future revenue leakage.',
    to: '/services#denial-management',
  },
  {
    n: '06',
    icon: ShieldCheck,
    title: 'Provider Credentialing',
    desc: 'Provider enrollment and payer linkage to ensure seamless practice credentialing.',
    to: '/services#credentialing',
  },
];

const steps = [
  {
    n: '01',
    title: 'Smart Integration',
    desc: 'Seamlessly capture every encounter from your EHR with automated scrubbing and rule-based validation.',
    img: '/about/doctor-hero.webp',
    pos: 'object-[50%_10%]'
  },
  {
    n: '02',
    title: 'Expert Execution',
    desc: 'Our certified billers handle the heavy lifting (edits, attachments and payer follow-ups) within 24 to 48 hours.',
    img: '/team-2.webp'
  },
  {
    n: '03',
    title: 'Real-time Growth',
    desc: "Monitor your practice's health with interactive dashboards that turn raw data into actionable revenue strategies.",
    img: '/team-3.webp'
  }
];

const specialtiesServed = [
  { name: 'Cardiology', path: '/specialties/cardiology', icon: HeartPulse },
  { name: 'Mental Health', path: '/specialties/mental-health-counseling', icon: Brain },
  { name: 'Orthopedics', path: '/specialties/orthopedics', icon: Bone },
  { name: 'Pediatrics', path: '/specialties/pediatrics', icon: Baby },
  { name: 'Radiology', path: '/specialties/radiology', icon: Scan },
  { name: 'Dermatology', path: '/specialties/dermatology', icon: Sparkles },
  { name: 'Internal Medicine', path: '/specialties/internal-medicine', icon: Stethoscope },
  { name: 'Physical Therapy', path: '/specialties', icon: Activity },
  { name: 'Urgent Care', path: '/specialties', icon: Hospital },
  { name: 'Telehealth', path: '/specialties', icon: Headset },
];

const reasons = [
  { icon: LineChart, t: 'Revenue Cycle Management', d: 'Highly qualified, experienced team handling end-to-end RCM.' },
  { icon: BadgeCheck, t: '99% Clean Claim Standard', d: 'Rigorous scrubbing ensures claims are paid the first time.' },
  { icon: Stethoscope, t: 'Qualified Billers', d: 'Certified experts treating your AR like a product, not a backlog.' },
  { icon: Code2, t: 'Medical Coding', d: 'ICD-10 and CPT accuracy to eliminate coding-related denials.' },
  { icon: BarChart3, t: 'Financial Analysis', d: 'Dashboards that explain root causes and quantify growth.' },
  { icon: Zap, t: 'Increasing Revenue', d: 'Consistent optimization to maximize practice profitability.' },
];

const command = [
  {
    icon: ShieldCheck,
    t: 'Precision Denial Prevention',
    d: 'Most denials are preventable. Our engine identifies missing modifiers, mismatched codes, and eligibility gaps before the claim leaves your system.',
    meta: ['Pre-Submission Audit', '100% Coverage', 'Payer Ruleset', '10M+ Logics'],
  },
  {
    icon: Activity,
    t: 'Live Payer Analytics',
    d: 'Watch claims move through the payer network with sub-second status updates and direct clearinghouse integration.',
    meta: [],
  },
  {
    icon: Wallet,
    t: 'Strategic Cashflow',
    d: 'Accelerate your AR cycle by automating follow-ups and prioritizing high-value recovery opportunities.',
    meta: [],
  },
];

const infra = [
  { t: 'Medical Practice', d: 'Secured Data Stream', lat: '99.9% Latency', note: 'Real-time Scrubbing. Claims validated against 10M+ payer rules in milliseconds.', icon: Hospital },
  { t: 'DevMedSynx Engine', d: 'Secured Data Stream', lat: '99.9% Latency', note: 'Smart Audit. AI-driven detection of missing modifiers and coding errors.', icon: Zap },
  { t: 'Major Payers', d: 'Secured Data Stream', lat: '99.9% Latency', note: 'Direct Connect. Direct clearinghouse integration bypasses legacy latency points.', icon: ShieldCheck },
];

const quotes = [
  {
    q: 'DevMedSynx tightened our cardiology edits and appeals. We finally see why claims stall, not just that they aged.',
    n: 'Priya N.',
    p: 'Hillcrest Cardiology, TX',
    img: '/team-1.webp'
  },
  {
    q: 'Our denial rate dropped dramatically once auth renewals lived in the same system as billing.',
    n: 'Marcus L.',
    p: 'Lakeside Behavioral Health, NY',
    img: '/team-2.webp'
  },
  {
    q: 'Weekly KPIs are board-ready. The team treats AR like a product, not a backlog.',
    n: 'Elena R.',
    p: 'BrightSprout Pediatrics, FL',
    img: '/team-3.webp'
  },
];

const faqs = [
  {
    q: 'What does a medical billing company do?',
    a: 'A medical billing company turns patient visits into paid claims. It checks eligibility, codes and submits claims, follows up with payers, appeals denials, posts payments and bills patients, so the practice gets paid faster without running a billing department.',
  },
  {
    q: 'How do I choose the best medical billing company?',
    a: 'Compare specialty experience, clean claim rate, days in A/R, how denials are handled, HIPAA safeguards, EHR fit, reporting and the pricing model. Ask for a free audit of your own claims so the comparison uses your data, not a sales sheet.',
  },
  {
    q: 'What is medical billing and how does it work?',
    a: 'Medical billing is the process of translating clinical encounters into standardized claims, submitting them to payers, posting payments, and following up until balances resolve. DevMedSynx manages the full loop with transparent reporting.',
  },
  {
    q: 'How much does it cost to outsource medical billing?',
    a: 'We price as a percentage of collections, quoted after a practice audit so the rate matches specialty mix, volume, and payer mix. You see the model before you switch.',
  },
  {
    q: 'What percentage do medical billing companies charge?',
    a: 'Market rates often sit between 4% and 8% of collections. Our quote is set after we review your claim volume and current leakage, not a one-size sticker price.',
  },
  {
    q: 'What is the difference between medical billing and medical coding?',
    a: 'Coding assigns CPT, ICD-10, and modifiers from the note. Billing submits the claim, posts the ERA or EOB, and works denials until the balance is resolved.',
  },
  {
    q: 'How long does it take to get paid after a claim is submitted?',
    a: 'Clean electronic claims often pay in 14 to 21 days. Our average AR is 22 days. Attachments, prior auth, and payer mix can extend that window.',
  },
  {
    q: 'What is a clean claim rate and why does it matter?',
    a: 'It is the share of claims accepted on first submission. A 99.2% clean rate means fewer rework loops, fewer denials, and cash that does not sit in AR.',
  },
  {
    q: 'Is outsourcing medical billing HIPAA compliant?',
    a: 'Yes. DevMedSynx operates HIPAA compliant, with access controls and encrypted handling of PHI on every service listed.',
  },
  {
    q: 'What EHR systems does your billing service integrate with?',
    a: 'We work with major EHRs including Epic, Cerner, athenahealth, and eClinicalWorks. Name yours on the audit form and we will confirm the capture path.',
  },
  {
    q: 'What happens when a claim is denied?',
    a: 'We read the CARC and RARC, fix the root cause, appeal or resubmit, and feed the pattern back into scrubbing so the same leak does not repeat.',
  },
  {
    q: 'Can I switch billing companies without losing revenue?',
    a: 'Yes. We run a parallel cutover. Open AR stays in view, new claims start on our queue, and submissions do not freeze during the handoff.',
  },
];

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://devmedsynx.com/#webpage',
      url: 'https://devmedsynx.com/',
      name: 'Medical Billing Company & RCM Services | DevMedSynx',
      isPartOf: { '@id': 'https://devmedsynx.com/#website' },
      about: { '@id': 'https://devmedsynx.com/#org' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

export default function Home() {
  const [openFaq, setOpenFaq] = useState(-1);
  const [specIndex, setSpecIndex] = useState(0);
  const [specPaused, setSpecPaused] = useState(false);
  const activeSpec = specialtiesServed[specIndex];
  const ActiveSpecIcon = activeSpec.icon;

  useEffect(() => {
    if (specPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setSpecIndex((i) => (i + 1) % specialtiesServed.length);
    }, 2800);
    return () => clearInterval(id);
  }, [specPaused]);

  return (
    <main className="bg-white text-gray-600 antialiased font-sans pb-10">
      <Seo
        title="Medical Billing Company & RCM Services | DevMedSynx"
        description="Outsourced medical billing, coding, denial management and credentialing for US specialty practices. 99.2% clean claim target. Get a free billing audit."
        path="/"
        jsonLd={homeJsonLd}
      />

      {/* HERO SECTION */}
      <section className="relative bg-[#00236f] text-white pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img loading="eager" fetchpriority="high" decoding="async" 
            alt="Medical team" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay" 
            src="/specialties-hero.webp" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#00236f] via-[#00236f]/80 to-transparent"></div>
        </div>
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 relative z-10 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 md:pr-12 md:mt-10">
            <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded mb-4 inline-block tracking-wider uppercase backdrop-blur-sm">
              PRECISION REVENUE ENGINE
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Medical Billing Services.<br />Uncompromising Results.
            </h1>
            <p className="text-gray-300 text-base mb-8 max-w-lg leading-relaxed">
              We eliminate friction from your revenue cycle. Experience industry-leading clean claim rates and transparent analytics engineered for high-growth medical practices.
            </p>
            <div className="flex gap-4">
              <Link to="/contact" className="bg-white hover:bg-gray-100 text-[#00236f] px-8 py-3 rounded font-bold transition inline-flex items-center gap-2 shadow-xl">
                Start Free Audit <ArrowRight size={18} />
              </Link>
              <a href="#tech" className="border-2 border-white/60 hover:border-white hover:bg-white/10 text-white px-8 py-3 rounded font-bold transition inline-flex items-center gap-2">
                Explore Technology
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-gray-300 font-semibold">
              <div className="flex items-center gap-2"><ShieldCheck size={18} className="text-[#1e3a8a]"/> HIPAA-Compliant</div>
              <div className="flex items-center gap-2"><Lock size={18} className="text-[#1e3a8a]"/> SOC 2 Type II</div>
              <div className="flex items-center gap-2"><Hospital size={18} className="text-[#1e3a8a]"/> 500+ Practices</div>
            </div>
          </div>
          <div className="md:w-1/2 mt-10 md:mt-0 relative hidden md:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
              <img loading="lazy" decoding="async" alt="Practice operations" className="w-full h-[400px] object-cover" src="/home-hero-5.webp" />
            </div>
          </div>
        </div>
      </section>


      
      {/* ANIMATED STATS ROW */}
      <section className="bg-white py-8 relative z-10 border-b border-gray-100 overflow-hidden flex w-full">
        <div className="flex marquee-container whitespace-nowrap min-w-max">
          {[...ticker, ...ticker].map((item, i) => (
            <div key={i} className="flex items-center gap-4 px-12 border-r border-gray-200 shrink-0">
              <h3 className="text-3xl font-bold text-[#00236f]">{item.n}</h3>
              <p className="text-xs uppercase font-semibold tracking-wider text-gray-500 whitespace-nowrap">{item.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE OFFER GRID */}
      <section className="py-24 bg-[#f7f9fb] relative">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="bg-white text-[#1e3a8a] text-xs font-semibold px-3 py-1 rounded mb-4 inline-block tracking-wider uppercase shadow-sm">
              PRECISION REVENUE MANAGEMENT
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#00236f] mb-6">Engineered for Performance</h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              We combine industry-leading expertise with advanced analytics to deliver a medical billing experience that prioritizes your bottom line.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previewServices.map((service, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] text-center group hover:-translate-y-2 transition-all duration-300 hover:border-[#1e3a8a] border border-transparent">
                <div className="text-[#1e3a8a] mb-6 flex justify-center">
                  <div className="w-20 h-20 bg-[#f7f9fb] rounded-full flex items-center justify-center group-hover:bg-[#1e3a8a] group-hover:text-white transition-colors duration-300">
                    <service.icon size={40} strokeWidth={1.5} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#00236f] mb-4">{service.title}</h3>
                <p className="text-gray-500 mb-8 text-sm leading-relaxed min-h-[60px]">{service.desc}</p>
                <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                  <Link to={service.to} className="text-[#00236f] font-semibold flex items-center gap-2 hover:text-[#1e3a8a] transition-colors text-sm">
                    Learn more <ArrowRight size={16} />
                  </Link>
                  <span className="text-3xl font-black text-gray-100 group-hover:text-[#1e3a8a]/10 transition-colors">{service.n}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR WORKING PROCESS */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 text-center">
          <span className="bg-[#f7f9fb] text-[#1e3a8a] text-xs font-semibold px-4 py-1.5 rounded mb-4 inline-block tracking-wider uppercase shadow-sm">
            THE PROCESS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#00236f] mb-20">Submit claims. We process. You collect.</h2>
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute top-16 left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-gray-300 hidden md:block z-0"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
              {steps.map((step, i) => (
                <div key={i} className="text-center group bg-white">
                  <div className="relative w-32 h-32 mx-auto mb-8 rounded-full p-2 bg-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <img loading="lazy" decoding="async" alt={step.title} className={`w-full h-full object-cover rounded-full ${step.pos || 'object-center'}`} src={step.img} />
                    <div className="absolute -top-2 -left-2 bg-[#1e3a8a] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-lg">
                      {step.n}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#00236f] mb-3">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALTIES SERVED */}
      <section className="py-24 bg-[#00236f] text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="lg:w-[38%] shrink-0">
              <span className="bg-white/10 text-white text-xs font-semibold px-3 py-1 rounded-lg mb-4 inline-block tracking-wider uppercase">
                Specialties served
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">Expertise across the healthcare spectrum</h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                Billing workflows matched to the specialty, so reimbursement stays compliant and complete for each provider type.
              </p>
              <Link
                to="/specialties"
                className="inline-flex items-center gap-2 bg-[#1e3a8a] text-white px-6 py-3 rounded-lg text-sm font-semibold btn-glow transition-all hover:opacity-90"
              >
                View all specialties <ArrowRight size={16} />
              </Link>
            </div>

            <div
              className={`spec-board relative w-full rounded-2xl border border-white/15 bg-white/[0.07] p-6 md:p-8 ${specPaused ? 'spec-board--paused' : ''}`}
              onMouseEnter={() => setSpecPaused(true)}
              onMouseLeave={() => setSpecPaused(false)}
            >
              <div className="spec-scan" aria-hidden="true" />
              <div className="relative z-10 flex items-center justify-between mb-4">
                <span className="spec-live">Spectrum live</span>
                <span className="text-xs font-semibold tabular-nums text-white/50">
                  {String(specIndex + 1).padStart(2, '0')} / 10
                </span>
              </div>
              <svg viewBox="0 0 320 36" className="relative z-10 w-full h-8 mb-3" fill="none" aria-hidden="true">
                <polyline
                  className="ecg-line"
                  points="0,18 28,18 36,8 44,28 52,18 88,18 96,6 104,30 112,18 160,18 168,10 176,26 184,18 240,18 248,7 256,29 264,18 320,18"
                  stroke="#ffffff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="relative z-10 h-0.5 bg-white/10 rounded-full overflow-hidden mb-6">
                <div key={specIndex} className="spec-progress h-full bg-white rounded-full" />
              </div>

              <Link
                to={activeSpec.path}
                className="relative z-10 flex items-center gap-5 mb-8 group"
              >
                <div key={activeSpec.name} className="spec-feature-in flex items-center gap-5 w-full">
                  <div className="w-16 h-16 rounded-xl bg-white text-[#00236f] flex items-center justify-center shrink-0 spec-node-pulse">
                    <ActiveSpecIcon size={30} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-2xl md:text-3xl font-bold leading-tight">{activeSpec.name}</h3>
                    <p className="text-white/60 text-sm mt-1">Specialized HIPAA workflows.</p>
                  </div>
                  <ArrowRight size={20} className="ml-auto shrink-0 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
              </Link>

              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-2">
                {specialtiesServed.map((spec, i) => {
                  const Icon = spec.icon;
                  const on = i === specIndex;
                  return (
                    <Link
                      key={spec.name}
                      to={spec.path}
                      onMouseEnter={() => setSpecIndex(i)}
                      className={`flex flex-col items-center gap-2 rounded-xl px-2 py-3 text-center transition-all duration-300 ${
                        on
                          ? 'bg-white text-[#00236f] shadow-[0_8px_24px_rgba(0,0,0,0.18)]'
                          : 'bg-white/10 text-white/80 hover:bg-white/20 hover:-translate-y-0.5'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="text-[11px] font-bold leading-tight">{spec.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="bg-[#f7f9fb] text-[#1e3a8a] text-xs font-semibold px-3 py-1 rounded mb-4 inline-block tracking-wider uppercase">
              PARTNERS IN CARE
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#00236f] mb-6">Why Choose Us?</h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              We are an extension of your staff. You heal, and we manage the revenue. Together, we provide the absolute best care for your patients.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, i) => (
              <div key={i} className="flex gap-4 p-6 rounded-2xl hover:bg-[#f7f9fb] transition-colors border border-transparent hover:border-gray-200">
                <div className="w-14 h-14 bg-[#1e3a8a]/10 text-[#1e3a8a] rounded-xl flex items-center justify-center shrink-0">
                  <reason.icon size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#00236f] mb-2">{reason.t}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{reason.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMAND CENTER */}
      <section id="tech" className="py-24 bg-[#f7f9fb] border-y border-gray-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div className="flex flex-col lg:flex-row gap-16 items-start relative">
            <div className="lg:w-5/12 pb-24">
              <span className="bg-white text-[#1e3a8a] text-xs font-semibold px-3 py-1 rounded mb-4 inline-block tracking-wider uppercase border border-gray-200">
                THE COMMAND CENTER
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#00236f] mb-6 leading-tight">Total control over your financial health</h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-10">
                Ditch the blind spots. Our proprietary engine provides a 360° view of every claim, every dollar, and every denial in real-time.
              </p>
              
              <div className="relative space-y-32 mt-8 pb-32">
                {command.map((item, i) => (
                  <div 
                    key={i} 
                    className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex gap-4 hover:shadow-xl transition-all duration-500 sticky h-[280px] lg:h-[250px]"
                    style={{ top: `calc(150px + ${i * 24}px)`, zIndex: i + 1 }}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#eff6ff] flex items-center justify-center shrink-0 text-[#1e3a8a]">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#00236f] mb-2">{item.t}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed mb-3">{item.d}</p>
                      {item.meta.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {item.meta.map((m, j) => (
                            <span key={j} className="text-[11px] font-semibold bg-[#f7f9fb] text-[#00236f] px-2 py-1 rounded">{m}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-7/12 sticky top-32 mb-24 lg:mb-0">
              <img loading="lazy" decoding="async" src="/command-center-3.webp" alt="Dashboard" className="w-full max-h-[70vh] rounded-2xl shadow-2xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* THE INFRASTRUCTURE */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 text-center">
          <span className="bg-[#f7f9fb] text-[#1e3a8a] text-xs font-semibold px-3 py-1 rounded mb-4 inline-block tracking-wider uppercase">
            THE INFRASTRUCTURE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#00236f] mb-6">Automated Precision Flow</h2>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed mb-16">
            A high-speed, HIPAA-secured pipeline that sanitizes, audits, and transmits claims with sub-second latency.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 relative max-w-5xl mx-auto">
            {infra.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.t}
                  className="group relative bg-white text-left rounded-xl border border-[#c5c5d3]/50 p-8 overflow-hidden ambient-shadow transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1e3a8a]/40 hover:shadow-[0_16px_40px_rgba(30,58,138,0.16)]"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-[#1e3a8a] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center transition-all duration-300 group-hover:bg-[#00236f] group-hover:text-white group-hover:shadow-[0_0_15px_rgba(30,58,138,0.45)]">
                      <Icon size={22} />
                    </div>
                    <span className="bg-[#eff6ff] text-[#1e3a8a] text-xs font-bold px-2.5 py-1 rounded-lg">{item.lat}</span>
                  </div>
                  <h4 className="text-xl font-bold text-[#00236f] mb-3">{item.t}</h4>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1e3a8a] mb-4">
                    <Lock size={16} /> {item.d}
                  </div>
                  <p className="text-[#515f74] text-sm leading-relaxed">{item.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-[#00236f] text-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 text-center">
          <span className="bg-white/10 text-white text-xs font-semibold px-3 py-1 rounded mb-4 inline-block tracking-wider uppercase">
            CLINICAL TRUST
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-16">Join 500+ practices optimizing their revenue</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {quotes.map((quote, i) => (
              <div key={i} className="bg-white/10 border border-white/20 p-10 rounded-2xl backdrop-blur-sm relative group hover:bg-white/15 transition-colors">
                <div className="text-yellow-400 text-sm mb-6 flex gap-1">
                  {[1,2,3,4,5].map(star => <span key={star}>★</span>)}
                </div>
                <p className="text-gray-200 text-base italic mb-8 leading-relaxed">"{quote.q}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <img loading="lazy" decoding="async" alt={quote.n} className="w-14 h-14 rounded-full object-cover border-2 border-white/30" src={quote.img} />
                  <div>
                    <h4 className="font-bold text-white text-sm">{quote.n}</h4>
                    <p className="text-gray-400 text-xs font-semibold mt-1">{quote.p}</p>
                  </div>
                </div>
                <Quote size={48} className="absolute bottom-8 right-8 text-white/5" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#f7f9fb]">
        <div className="max-w-[800px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#00236f] mb-6">Frequently Asked Questions</h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Everything you need to know about our precision billing engine.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between font-bold text-[#00236f] hover:text-[#1e3a8a] transition-colors"
                >
                  {faq.q}
                  {openFaq === i ? <ChevronUp size={20} className="text-[#1e3a8a]" /> : <ChevronDown size={20} className="text-gray-400" />}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-[800px] mx-auto px-4 md:px-10">
          <h2 className="text-3xl md:text-5xl font-bold text-[#00236f] mb-6 leading-tight">Ready to Recapture Your Revenue?</h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-10">
            Get a comprehensive free practice audit. We'll benchmark your KPIs and quantify your denial leakage in 48 hours.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="bg-[#1e3a8a] hover:bg-[#001a52] text-white px-8 py-3.5 rounded font-bold transition inline-flex items-center gap-2 shadow-lg">
              Start Your Free Audit <ArrowRight size={18} />
            </Link>
            <Link to="/services/medical-billing" className="bg-[#f7f9fb] hover:bg-gray-200 text-[#00236f] px-8 py-3.5 rounded font-bold transition inline-flex items-center gap-2">
              View Pricing
            </Link>
          </div>
          <div className="mt-8 flex justify-center gap-8 text-sm font-semibold text-gray-500">
            <div className="flex items-center gap-2"><BadgeCheck size={18} className="text-green-500"/> 500+ practices</div>
            <div className="flex items-center gap-2"><ShieldCheck size={18} className="text-green-500"/> HIPAA secure</div>
            <div className="flex items-center gap-2"><Zap size={18} className="text-green-500"/> 48hr response</div>
          </div>
        </div>
      </section>

    </main>
  );
}
