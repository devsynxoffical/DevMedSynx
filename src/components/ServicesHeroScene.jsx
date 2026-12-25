import React from 'react';

export default function ServicesHeroScene() {
  return (
    <div className="svc-hero-scene">
      <div className="svc-blob-bg" aria-hidden="true" />
      <img loading="eager" fetchPriority="high" decoding="async"
        className="svc-lottie-art"
        src="/lottie/medical-care.svg"
        alt=""
        width="560"
        height="560"
        aria-hidden="true"
      />
      <a
        href="https://storyset.com/medical"
        className="svc-credit"
        target="_blank"
        rel="noreferrer"
      >
        Illustration by Storyset
      </a>
    </div>
  );
}
