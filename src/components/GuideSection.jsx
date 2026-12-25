import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export function Guide({ guide }) {
  if (!guide) return null;
  return (
    <div className="mt-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1.5 h-8 bg-[#1e3a8a] rounded-full" />
        <h2 className="text-2xl font-bold text-[#00236f]">{guide.title}</h2>
      </div>
      <div className="space-y-8">
        {guide.sections.map((sec) => (
          <div key={sec.h}>
            <h3 className="text-[19px] font-semibold text-[#00236f] mb-3">{sec.h}</h3>
            {(sec.p || []).map((para) => (
              <p key={para.slice(0, 40)} className="text-[15px] leading-7 text-[#515f74] mb-3">{para}</p>
            ))}
            {sec.bullets && (
              <ul className="space-y-2 mt-2">
                {sec.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 text-[15px] leading-6 text-[#515f74]">
                    <CheckCircle2 size={17} className="text-[#1e3a8a] shrink-0 mt-[3px]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LinkCloud({ title, lede, items }) {
  if (!items?.length) return null;
  return (
    <section className="bg-white border-t border-gray-100 py-14">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <h2 className="text-2xl font-bold text-[#00236f] mb-2">{title}</h2>
        {lede && <p className="text-[15px] text-[#515f74] mb-6 max-w-2xl">{lede}</p>}
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5">
          {items.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="text-[15px] text-[#1e3a8a] hover:text-[#00236f] hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
