import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { 
    label: 'Services',
    to: '/services',
    dropdown: [
      { to: '/services/medical-billing', label: 'Medical Billing' },
      { to: '/services/revenue-cycle-management', label: 'RCM Services' },
      { to: '/services/virtual-medical-assistant', label: 'Virtual MA' },
      { to: '/services/medical-coding', label: 'Medical Coding' },
      { to: '/services/payment-posting', label: 'Payment Posting' },
      { to: '/services/virtual-receptionist', label: 'Virtual Receptionist' },
      { to: '/services/healthcare-seo', label: 'Healthcare SEO' },
      { to: '/services/credentialing', label: 'Credentialing' },
    ]
  },
  { 
    label: 'Specialties',
    to: '/specialties',
    dropdown: [
      { to: '/specialties/cardiology', label: 'Cardiology' },
      { to: '/specialties/orthopedics', label: 'Orthopedics' },
      { to: '/specialties/pediatrics', label: 'Pediatrics' },
      { to: '/specialties/mental-health-counseling', label: 'Mental Health' },
      { to: '/specialties/radiology', label: 'Radiology' },
      { to: '/specialties/dermatology', label: 'Dermatology' },
      { to: '/specialties/internal-medicine', label: 'Internal Medicine' },
    ]
  },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog' },
  { to: '/learn', label: 'Guides' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="fixed w-full z-50 bg-white border-b border-[#c5c5d3]/30 h-16">
      <div className="mx-auto px-4 md:px-10 h-16 max-w-[1440px] flex justify-between items-center">
        <Link to="/" className="flex items-center shrink-0">
          <img loading="eager" fetchPriority="high" decoding="async" src="/logo.webp" alt="DevMedSynx" className="h-16 w-auto object-contain scale-[1.5] origin-left" />
        </Link>

        <div className="hidden lg:flex items-center gap-2 text-[15px] font-semibold h-full">
          {navLinks.map((link) => {
            const active =
              link.to === '/contact' ? pathname === '/contact'
              : link.to === '/blog' ? pathname.startsWith('/blog')
              : link.to === '/about' ? pathname === '/about'
              : link.label === 'Specialties' ? pathname.startsWith('/specialties')
              : link.label === 'Services' ? pathname.startsWith('/services')
              : link.to === '/' && pathname === '/';
            return (
              <div key={link.label} className="relative group flex items-center h-full">
                <Link
                  to={link.to}
                  className={`relative px-4 py-2 transition-colors flex items-center gap-1.5 ${active ? 'text-[#00236f]' : 'text-gray-600 hover:text-[#00236f]'}`}
                >
                  {link.label}
                  {link.dropdown && <ChevronDown size={14} className="text-gray-400 group-hover:rotate-180 transition-transform duration-200" />}
                  <span className={`absolute bottom-0 inset-x-3 h-[2.5px] bg-[#1e3a8a] rounded-full origin-center transition-all duration-300 ${active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'}`}></span>
                </Link>
                
                {link.dropdown && (
                  <div className="absolute top-[52px] left-1/2 -translate-x-1/2 w-64 bg-white border border-gray-100 rounded-2xl shadow-xl py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="space-y-0.5">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          className="block px-5 py-2.5 text-[14px] text-gray-600 hover:text-[#00236f] hover:bg-gray-50 font-medium transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                      <div className="border-t border-gray-50 mt-2 pt-2">
                        <Link
                          to={link.to}
                          className="block px-5 py-2 text-[14px] text-[#1e3a8a] hover:text-[#00236f] font-bold transition-colors"
                        >
                          View All {link.label}
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex bg-[#1e3a8a] text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            Free practice audit
          </Link>
          <button
            type="button"
            className="lg:hidden p-2 rounded-xl border text-[#00236f] border-[#c5c5d3]"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden mx-4 mt-3 rounded-2xl border border-[#c5c5d3]/30 bg-white/95 backdrop-blur-xl p-4 max-h-[80vh] overflow-y-auto"
          >
            {navLinks.map((link) => (
              <div key={link.to || link.label} className="border-b border-gray-50 last:border-none">
                {link.dropdown ? (
                  <details className="group [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex items-center justify-between px-4 py-3 font-semibold rounded-xl text-[#334155] hover:text-[#00236f] hover:bg-[#00236f]/5 list-none cursor-pointer">
                      {link.label}
                      <ChevronDown size={16} className="text-gray-400 group-open:rotate-180 transition-transform duration-200" />
                    </summary>
                    <div className="pl-6 space-y-1 mt-1 pb-3">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          onClick={() => setOpen(false)}
                          className="block px-4 py-2 text-sm font-medium text-gray-500 hover:text-[#00236f] rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                      <div className="border-t border-gray-50 mt-2 pt-2">
                        <Link
                          to={link.to}
                          onClick={() => setOpen(false)}
                          className="block px-4 py-1.5 text-sm font-bold text-[#1e3a8a] hover:text-[#00236f] transition-colors"
                        >
                          View All {link.label}
                        </Link>
                      </div>
                    </div>
                  </details>
                ) : (
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 font-semibold rounded-xl text-[#334155] hover:text-[#00236f] hover:bg-[#00236f]/5 transition-colors"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 flex justify-center px-6 py-3 font-bold bg-[#1e3a8a] text-white rounded-full shadow-lg"
            >
              Free practice audit
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
