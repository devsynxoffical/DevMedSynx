import React from 'react';
import { Activity } from 'lucide-react';

const codes = {
  Cardiology: { cpt: '93000', icd: 'I25.10' },
  Orthopedics: { cpt: '27447', icd: 'M17.11' },
  Pediatrics: { cpt: '99392', icd: 'Z00.129' },
  Dermatology: { cpt: '17000', icd: 'L70.0' },
  Radiology: { cpt: '71046', icd: 'R91.8' },
  Psychiatry: { cpt: '90837', icd: 'F32.1' },
};

export default function SpecialtiesHeroScene({ Icon = Activity, name = 'Cardiology' }) {
  const pair = codes[name] || codes.Cardiology;

  return (
    <div className="relative w-full h-[400px] md:h-[480px] rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 hover:shadow-blue-900/20">
      <img loading="eager" fetchPriority="high" decoding="async"
        src="/specialties-hero.webp"
        alt="Team of specialized medical professionals"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#00236f]/80 via-[#00236f]/20 to-transparent"></div>
      
      {/* Dynamic Widget Overlay */}
      <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl flex items-center justify-between border border-white/50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#eff6ff] text-[#1e3a8a] flex items-center justify-center shrink-0 border border-[#c5c5d3]/40">
            <Icon size={24} />
          </div>
          <div>
            <p className="text-[#00236f] font-bold text-lg">{name}</p>
            <div className="flex items-center gap-3 mt-1 text-[13px]">
              <span className="text-[#515f74] font-medium">CPT: <b className="text-[#1e3a8a]">{pair.cpt}</b></span>
              <span className="w-1 h-1 rounded-full bg-[#c5c5d3]"></span>
              <span className="text-[#515f74] font-medium">ICD-10: <b className="text-[#1e3a8a]">{pair.icd}</b></span>
            </div>
          </div>
        </div>
        
        {/* Animated Heart Rate */}
        <div className="hidden sm:flex flex-col items-end gap-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#515f74]">HR</span>
            <span className="text-xl font-black text-[#00236f]">72</span>
          </div>
          <svg viewBox="0 0 100 20" fill="none" className="w-20 h-5">
            <path
              d="M0 10 H15 L20 10 L25 2 L32 18 L38 10 H55 L60 10 L65 4 L70 14 L75 10 H100"
              stroke="#1e3a8a"
              strokeWidth="2"
              className="ecg-line"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
