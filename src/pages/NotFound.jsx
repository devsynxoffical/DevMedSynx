import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <main className="bg-[#f7f9fb] min-h-[70vh] flex items-center justify-center px-6 pt-32 pb-20">
      <Seo
        title="Page not found | DevMedSynx"
        description="The page you are looking for does not exist. Explore DevMedSynx medical billing services or request a free billing audit."
        path="/404"
        noindex
      />
      <div className="text-center max-w-xl">
        <p className="text-sm font-semibold tracking-widest text-[#1e3a8a] uppercase mb-3">404</p>
        <h1 className="text-3xl md:text-4xl font-semibold text-[#00236f] mb-4">This page could not be found</h1>
        <p className="text-[#515f74] mb-8">The link may be old or mistyped. These pages are a good place to start:</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="px-5 py-2.5 rounded-lg bg-[#1e3a8a] text-white text-sm font-semibold">Home</Link>
          <Link to="/services" className="px-5 py-2.5 rounded-lg border border-[#c5c5d3] text-[#00236f] text-sm font-semibold">Services</Link>
          <Link to="/specialties" className="px-5 py-2.5 rounded-lg border border-[#c5c5d3] text-[#00236f] text-sm font-semibold">Specialties</Link>
          <Link to="/contact" className="px-5 py-2.5 rounded-lg border border-[#c5c5d3] text-[#00236f] text-sm font-semibold">Free billing audit</Link>
        </div>
      </div>
    </main>
  );
}
