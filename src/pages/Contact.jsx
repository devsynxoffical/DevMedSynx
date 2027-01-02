import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2, ChevronDown, Check,
  Phone, Mail, MapPin, Clock, Stethoscope, ArrowRight, ShieldCheck,
  Building2, User, Lock, ClipboardList, Search, FileCheck2,
} from 'lucide-react';
import Seo from '../components/Seo';
import { submitLead } from '../lib/lead';
import { specialties as specialtyDirectory } from '../data/specialties';

const STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia',
  'Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland',
  'Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey',
  'New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina',
  'South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming','District of Columbia',
];

const SPECIALTIES = [...specialtyDirectory.map((item) => item.name), 'Other'];
const METHODS = ['In-house', 'Outsourced', 'Hybrid'];

const steps = [
  {
    n: '01',
    icon: ClipboardList,
    title: 'Share your practice',
    desc: 'Specialty mix and current billing model. Takes two minutes.',
    meta: '2 minutes',
    action: 'Start the form',
  },
  {
    n: '02',
    icon: Search,
    title: 'Scoped revenue audit',
    desc: 'We review coding, denials, fee schedules, and A/R aging against your payer mix.',
    meta: 'Coding, denials, A/R',
    action: 'What we review',
  },
  {
    n: '03',
    icon: FileCheck2,
    title: 'A recovery plan',
    desc: 'You get a written findings brief and a path to recover missed collections.',
    meta: 'Written brief',
    action: 'Request your audit',
  },
];

const faqs = [
  {
    q: 'What does a revenue audit include?',
    a: "Our audit covers coding accuracy, fee schedule analysis, denial trends, and AR aging to provide a holistic view of your practice's financial health.",
  },
  {
    q: 'How long does the audit take?',
    a: 'Typically, a comprehensive audit takes 2-3 weeks from the time we receive access to your data.',
  },
  {
    q: 'Is my data secure?',
    a: 'Yes. We are fully HIPAA compliant, utilize AES-256 encryption, and maintain strict access controls for all client data.',
  },
  {
    q: 'How do I contact DevMedSynx for a medical billing audit?',
    a: 'Submit the form on this page, call +1 (386) 456-4019, or email info@devmedsynx.com. A revenue specialist typically replies within one business day.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': 'https://devmedsynx.com/contact#page',
      url: 'https://devmedsynx.com/contact',
      name: 'Contact Us - DevMedSynx',
      isPartOf: { '@id': 'https://devmedsynx.com/#org' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://devmedsynx.com/' },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://devmedsynx.com/contact' },
      ],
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

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [trap, setTrap] = useState('');
  const [specialtyError, setSpecialtyError] = useState(false);
  const [stateError, setStateError] = useState(false);
  const [form, setForm] = useState({
    practice: '',
    specialty: '',
    state: '',
    method: 'In-house',
    name: '',
    email: '',
  });

  const setField = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const missingSpecialty = !form.specialty;
    const missingState = !form.state;
    setSpecialtyError(missingSpecialty);
    setStateError(missingState);
    if (missingSpecialty || missingState) return;
    setSending(true);
    setSendError('');
    submitLead({ type: 'audit', ...form, website: trap })
      .then(() => setSent(true))
      .catch((err) => setSendError(err.message))
      .finally(() => setSending(false));
  };

  return (
    <main className="bg-[#f7f9fb] text-[#191c1e] min-h-screen flex flex-col antialiased">
      <Seo
        title="Free Medical Billing Audit | Contact DevMedSynx"
        description="Request a free medical billing audit. A revenue specialist replies within one business day. HIPAA compliant. Call +1 (386) 456-4019 or send the form."
        path="/contact"
        jsonLd={jsonLd}
      />

      <section className="relative bg-[#eff6ff] overflow-hidden border-b border-[#c5c5d3]/30">
        <div className="absolute inset-0 hero-grain" />
        <div className="absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#1e3a8a]/8 blur-3xl pointer-events-none" />

        <div className="relative max-w-[1440px] mx-auto px-4 md:px-10 pt-28 pb-16 md:pb-20 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 bg-white border border-[#c5c5d3]/50 text-[#00236f] px-3 py-1.5 rounded-lg text-[12px] font-semibold uppercase tracking-wider mb-5">
              <Stethoscope size={14} /> Contact DevMedSynx
            </span>
            <h1 className="text-[32px] leading-10 md:text-[44px] md:leading-[52px] font-semibold tracking-tight text-[#00236f] mb-4">
              Request a free practice audit
            </h1>
            <p className="text-[17px] leading-7 text-[#515f74] max-w-xl mb-7">
              A HIPAA compliant billing specialist will review coding, denials, and A/R for your specialty mix, and reply within one business day.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href="#audit-form"
                className="inline-flex items-center gap-2 bg-[#1e3a8a] text-white px-5 py-2.5 rounded-lg text-sm font-semibold btn-glow"
              >
                Start the audit form <ArrowRight size={16} />
              </a>
              <a
                href="tel:+13864564019"
                className="inline-flex items-center gap-2 bg-white border border-[#c5c5d3] text-[#00236f] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#00236f]/5 transition-colors"
              >
                <Phone size={16} /> +1 (386) 456-4019
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              {['HIPAA compliant', 'AAPC / AHIMA coding', 'Nationwide'].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 bg-white border border-[#c5c5d3]/40 text-[#00236f] text-[12px] font-medium px-3 py-1.5 rounded-lg"
                >
                  <ShieldCheck size={13} className="text-[#1e3a8a]" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-xl overflow-hidden border border-[#c5c5d3]/30 ambient-shadow">
              <img loading="eager" fetchPriority="high" decoding="async"
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1400&auto=format&fit=crop"
                alt="Physician reviewing clinical records with the care team"
                className="w-full h-[280px] md:h-[380px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00236f]/30 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white border-y border-[#c5c5d3]/40">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { n: '99.2%', l: 'Clean claims' },
            { n: '22 days', l: 'Avg. A/R' },
            { n: '1 day', l: 'Specialist reply' },
            { n: 'HIPAA', l: 'AES-256 encrypted' },
          ].map((item) => (
            <div key={item.l} className="text-center md:text-left">
              <p className="text-[#00236f] text-xl font-bold">{item.n}</p>
              <p className="text-[#515f74] text-[12px] uppercase tracking-wider mt-0.5">{item.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-16 md:py-20 grid lg:grid-cols-12 gap-10 items-center">
        <motion.aside
          className="lg:col-span-4 self-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <div className="bg-white rounded-xl border border-[#c5c5d3]/40 overflow-hidden ambient-shadow">
            <div className="relative h-[148px] md:h-[168px]">
              <img loading="lazy" decoding="async"
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1400&auto=format&fit=crop"
                alt="Physician consulting with a patient in clinic"
                className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00236f]/80 via-[#00236f]/15 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <p className="text-white text-sm font-semibold">Specialty practices led by physicians</p>
                <p className="text-white/80 text-[12px] mt-0.5">Nationwide from Alamogordo, New Mexico</p>
              </div>
            </div>

            <div className="divide-y divide-[#c5c5d3]/35">
              <a href="tel:+13864564019" className="flex items-center gap-3 px-5 py-4 hover:bg-[#eff6ff] transition-colors">
                <span className="w-10 h-10 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-[#757682] font-semibold">Call</span>
                  <span className="text-sm font-semibold text-[#00236f]">+1 (386) 456-4019</span>
                </span>
              </a>
              <a href="mailto:info@devmedsynx.com" className="flex items-center gap-3 px-5 py-4 hover:bg-[#eff6ff] transition-colors">
                <span className="w-10 h-10 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-[#757682] font-semibold">Email</span>
                  <span className="text-sm font-semibold text-[#00236f] truncate">info@devmedsynx.com</span>
                </span>
              </a>
              <div className="flex items-center gap-3 px-5 py-4">
                <span className="w-10 h-10 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#757682] font-semibold">Office</p>
                  <p className="text-sm font-semibold text-[#00236f]">1119 Ohio Ave, Alamogordo, NM 88310, United States</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-5 py-4">
                <span className="w-10 h-10 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center shrink-0">
                  <Clock size={18} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#757682] font-semibold">Hours</p>
                  <p className="text-sm font-semibold text-[#00236f]">Mon to Fri, 8am to 6pm CT</p>
                </div>
              </div>
            </div>
          </div>
        </motion.aside>

        <motion.div
          id="audit-form"
          className="lg:col-span-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
        >
          <div className="bg-white rounded-xl border border-[#c5c5d3]/40 overflow-hidden ambient-shadow h-full">
            <div className="bg-[#00236f] px-6 md:px-8 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-white/70 font-semibold mb-1">Confidential intake</p>
                <h2 className="text-xl md:text-[22px] font-semibold text-white">Request a Free Practice Audit</h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white shrink-0">
                <ShieldCheck size={13} /> HIPAA
              </span>
            </div>

            <div className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-10 text-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#00236f]/10 text-[#00236f] flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 size={28} />
                    </div>
                    <h3 className="text-xl font-medium text-[#00236f] mb-2">We received your request.</h3>
                    <p className="text-[#334155] max-w-md mx-auto">
                      A DevMedSynx specialist will contact you within one business day with a scoped audit plan.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-7" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div>
                      <div className="flex items-center gap-2.5 mb-4">
                        <span className="w-7 h-7 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center">
                          <Building2 size={14} />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#00236f]">Practice details</p>
                          <p className="text-[12px] text-[#757682]">Used only to scope your audit. No PHI.</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <Field label="Practice Name">
                          <input
                            required
                            className="contact-input"
                            value={form.practice}
                            onChange={setField('practice')}
                            autoComplete="organization"
                            placeholder="e.g. Summit Cardiology Associates"
                          />
                        </Field>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <span className="contact-label">Specialty</span>
                            <NiceSelect
                              value={form.specialty}
                              placeholder="Select specialty"
                              options={SPECIALTIES}
                              error={specialtyError}
                              onChange={(value) => {
                                setSpecialtyError(false);
                                setForm((prev) => ({ ...prev, specialty: value }));
                              }}
                            />
                            {specialtyError && (
                              <p className="text-[12px] text-[#1e3a8a] mt-1.5">Select a specialty to continue.</p>
                            )}
                          </div>
                          <div>
                            <span className="contact-label">Practice State</span>
                            <NiceSelect
                              value={form.state}
                              placeholder="Select state"
                              options={STATES}
                              searchable
                              searchPlaceholder="Search states…"
                              error={stateError}
                              onChange={(value) => {
                                setStateError(false);
                                setForm((prev) => ({ ...prev, state: value }));
                              }}
                            />
                            {stateError && (
                              <p className="text-[12px] text-[#1e3a8a] mt-1.5">Select a practice state to continue.</p>
                            )}
                          </div>
                        </div>
                        <div>
                          <span className="contact-label">Billing Method</span>
                          <div className="grid grid-cols-3 gap-2">
                            {METHODS.map((item) => {
                              const active = form.method === item;
                              return (
                                <button
                                  key={item}
                                  type="button"
                                  onClick={() => setForm((prev) => ({ ...prev, method: item }))}
                                  className={`rounded-lg border px-2 py-2.5 text-[12px] sm:text-[13px] font-semibold transition-colors ${
                                    active
                                      ? 'bg-[#1e3a8a] border-[#1e3a8a] text-white'
                                      : 'bg-[#f7f9fb] border-[#c5c5d3] text-[#00236f] hover:border-[#1e3a8a]/50'
                                  }`}
                                >
                                  {item}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-[#c5c5d3]/40 pt-6">
                      <div className="flex items-center gap-2.5 mb-4">
                        <span className="w-7 h-7 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center">
                          <User size={14} />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#00236f]">Your contact</p>
                          <p className="text-[12px] text-[#757682]">Where a specialist should reply.</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field label="Contact Person">
                          <input
                            required
                            className="contact-input"
                            value={form.name}
                            onChange={setField('name')}
                            autoComplete="name"
                            placeholder="Full name"
                          />
                        </Field>
                        <Field label="Email">
                          <input
                            required
                            type="email"
                            className="contact-input"
                            value={form.email}
                            onChange={setField('email')}
                            autoComplete="email"
                            placeholder="name@practice.com"
                          />
                        </Field>
                      </div>
                    </div>

                    <div>
                      <input
                        type="text"
                        name="website"
                        value={trap}
                        onChange={(e) => setTrap(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="hidden"
                      />
                      {sendError && (
                        <p role="alert" className="mb-3 text-sm text-red-700 text-center">{sendError}</p>
                      )}
                      <button
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#1e3a8a] text-white font-semibold text-sm py-3.5 rounded-lg btn-glow transition-all hover:opacity-90 disabled:opacity-60"
                        type="submit"
                        disabled={sending}
                      >
                        {sending ? 'Sending...' : <>Submit audit request <ArrowRight size={16} /></>}
                      </button>
                      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-[#757682]">
                        <span className="inline-flex items-center gap-1.5">
                          <Lock size={11} className="text-[#1e3a8a]" /> No PHI collected
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck size={12} className="text-[#1e3a8a]" /> AES-256 encrypted
                        </span>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-[#eff6ff] py-16 md:py-24">
        <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
        <div className="relative max-w-[1440px] mx-auto px-4 md:px-10">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12 md:mb-16">
            <p className="text-[#1e3a8a] font-bold text-sm uppercase tracking-widest mb-3">The process</p>
            <h2 className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-semibold text-[#00236f] mb-3">
              How a free audit works
            </h2>
            <p className="text-[#515f74] max-w-2xl mx-auto">Three steps from first contact to a written recovery brief.</p>
          </motion.div>

          <div className="relative">
            <div className="hidden md:block absolute top-[38px] left-[12%] right-[12%] h-[2px] bg-[#c5c5d3]/45">
              <motion.div
                className="h-full origin-left bg-[#1e3a8a]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.9, ease: 'easeOut', delay: 0.25 }}
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {steps.map((step, i) => (
                <motion.article
                  key={step.n}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: i * 0.12, duration: 0.5, ease: 'easeOut' }}
                  whileHover={{ y: -8, transition: { duration: 0.22 } }}
                  className="group relative bg-white rounded-xl border border-[#c5c5d3]/40 p-6 md:p-7 ambient-shadow overflow-hidden cursor-default transition-shadow duration-300 hover:border-[#1e3a8a]/40 hover:shadow-[0_12px_32px_rgba(30,58,138,0.16)]"
                >
                  <span className="absolute inset-x-0 top-0 h-[3px] bg-[#1e3a8a] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="relative z-10 w-14 h-14 rounded-lg bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center transition-all duration-300 group-hover:bg-[#00236f] group-hover:text-white group-hover:shadow-[0_0_15px_rgba(30,58,138,0.45)]">
                      <step.icon size={26} strokeWidth={1.6} />
                    </div>
                    <span className="text-[13px] font-bold tracking-[0.16em] text-[#1e3a8a]/45 group-hover:text-[#1e3a8a] transition-colors">
                      {step.n}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#00236f] mb-2 group-hover:text-[#1e3a8a] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[#515f74] text-[15px] leading-6 mb-5">{step.desc}</p>
                  <div className="flex items-center justify-between gap-3 mt-auto">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#757682] bg-[#f7f9fb] border border-[#c5c5d3]/40 px-2.5 py-1 rounded-lg">
                      {step.meta}
                    </span>
                    <a
                      href="#audit-form"
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1e3a8a] opacity-70 translate-x-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                    >
                      {step.action}
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-10 md:mt-12"
          >
            <a
              href="#audit-form"
              className="inline-flex items-center gap-2 bg-[#1e3a8a] text-white px-6 py-3 rounded-lg text-sm font-semibold btn-glow transition-all hover:opacity-90"
            >
              Start the audit form
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 md:px-10 py-16 md:py-20">
        <h2 className="text-2xl md:text-[32px] md:leading-10 font-semibold text-[#00236f] text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details key={faq.q} className="bg-white p-4 rounded-lg shadow-sm border border-[#c5c5d3]/30 group">
              <summary className="text-[17px] font-medium text-[#00236f] cursor-pointer list-none flex justify-between items-center gap-4">
                {faq.q}
                <ChevronDown size={22} className="shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-[#334155]">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="contact-label">{label}</span>
      {children}
    </label>
  );
}

function NiceSelect({ value, onChange, options, placeholder, searchable = false, searchPlaceholder = 'Search…', error = false }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (open && searchable) searchRef.current?.focus();
    if (!open) setQuery('');
  }, [open, searchable]);

  const filtered = searchable
    ? options.filter((item) => item.toLowerCase().includes(query.trim().toLowerCase()))
    : options;

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        className={`contact-select-trigger${open ? ' is-open' : ''}${!value ? ' is-placeholder' : ''}${error ? ' is-error' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{value || placeholder}</span>
        <ChevronDown size={16} className={`contact-select-chevron${open ? ' is-open' : ''}`} />
      </button>
      {open && (
        <div className="contact-select-menu" role="listbox">
          {searchable && (
            <input
              ref={searchRef}
              className="contact-select-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
            />
          )}
          <div className="contact-select-list">
            {filtered.map((item) => {
              const active = value === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`contact-select-option${active ? ' is-active' : ''}`}
                  onClick={() => {
                    onChange(item);
                    setOpen(false);
                  }}
                >
                  <span>{item}</span>
                  {active && <Check size={14} />}
                </button>
              );
            })}
            {filtered.length === 0 && (
              <p className="contact-select-empty">No matching states</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
