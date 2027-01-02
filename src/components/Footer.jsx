import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { services } from '../data/services';
import { featuredSpecialties } from '../data/specialties';

const socials = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/devmedsynx/',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.84c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.75 8.43-4.91 8.43-9.93z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
        <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-4.71-6.23-5.4 6.23H2.74l7.73-8.84L1.25 2.25H8.08l4.25 5.62 5.91-5.62zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/devmedsynx/',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/devmedsynx',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.75V20h3.19V8.5zM5.34 3C4.22 3 3.3 3.92 3.3 5.04c0 1.1.9 2.02 2.04 2.02 1.13 0 2.04-.92 2.04-2.02C7.38 3.92 6.47 3 5.34 3zM20.25 20h-3.18v-5.6c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95V20H9.88V8.5h3.05v1.57h.04c.43-.81 1.47-1.66 3.02-1.66 3.23 0 3.82 2.13 3.82 4.9V20z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#e0e3e5] text-[#191c1e] w-full py-16 border-t border-[#c5c5d3]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center mb-4 h-12 w-56 overflow-hidden">
              <img loading="lazy" decoding="async" src="/logo-full.webp" alt="DevMedSynx" className="h-12 w-56 object-cover object-left" />
            </Link>
            <p className="text-[#334155] text-sm leading-relaxed mb-6 pr-4">
              Transforming healthcare revenue cycles through precision, technology, and industry-leading expertise. HIPAA-compliant and nationwide.
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <img loading="lazy" decoding="async"
                src="/hipaa-badge.webp"
                alt="HIPAA Compliant"
                className="h-12 w-auto object-contain"
              />
              <a
                href="https://www.bbb.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img loading="lazy" decoding="async"
                  src="/bbb-accredited.webp"
                  alt="BBB Accredited Business"
                  className="h-12 w-auto rounded-md shadow-sm"
                />
              </a>
            </div>
            <nav aria-label="Social media" className="flex items-center gap-2">
              {socials.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="w-9 h-9 rounded-full bg-[#191c1e] text-white flex items-center justify-center hover:bg-[#1e3a8a] transition-colors"
                >
                  {item.icon}
                </a>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="font-semibold text-[#00236f] mb-4 text-sm">Services</h4>
            <ul className="space-y-3 text-[#334155] text-sm">
              {services.map((item) => (
                <li key={item.slug}>
                  <Link to={`/services/${item.slug}`} className="hover:text-[#1e3a8a] transition-colors">{item.short}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-semibold text-[#00236f] mb-4 text-sm">Specialties</h4>
            <ul className="space-y-3 text-[#334155] text-sm">
              {featuredSpecialties.map((item) => (
                <li key={item.slug}>
                  <Link to={`/specialties/${item.slug}`} className="hover:text-[#1e3a8a] transition-colors">{item.short}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <h4 className="font-semibold text-[#00236f] mb-4 text-sm">Contact & Support</h4>
            <div className="space-y-4 text-sm text-[#334155]">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#1e3a8a] shrink-0 mt-0.5" />
                <p>1119 Ohio Ave<br />Alamogordo, NM 88310<br />United States</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-[#1e3a8a] shrink-0 mt-0.5" />
                <a href="tel:+13864564019" className="hover:text-[#1e3a8a]">+1 (386) 456-4019</a>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-[#1e3a8a] shrink-0 mt-0.5" />
                <a href="mailto:info@devmedsynx.com" className="hover:text-[#1e3a8a]">info@devmedsynx.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#c5c5d3] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#334155]">
          <p>© {new Date().getFullYear()} DevMedSynx RCM. HIPAA Compliant. AES-256 Encrypted.</p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-[#1e3a8a] hover:underline">About</Link>
            <Link to="/blog" className="hover:text-[#1e3a8a] hover:underline">Blog</Link>
            <Link to="/learn" className="hover:text-[#1e3a8a] hover:underline">Guides</Link>
            <a href="#" className="hover:text-[#1e3a8a] hover:underline">Privacy Policy</a>
            <a href="#" className="hover:text-[#1e3a8a] hover:underline">Terms of Service</a>
            <a href="/sitemap.xml" className="hover:text-[#1e3a8a] hover:underline">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
