import React from 'react';

const cells = Array.from({ length: 16 }, (_, i) => i);

export default function WhoWeAreScene() {
  return (
    <div className="who-scene" aria-hidden="true">
      <div className="who-glow" />

      <div className="who-cal">
        <div className="who-cal-head" />
        <span className="who-cal-ring" style={{ left: 28 }} />
        <span className="who-cal-ring" style={{ right: 28, left: 'auto' }} />
        <div className="who-cal-grid">
          {cells.map((i) => (
            <div key={i} className="who-cal-cell">
              {i === 5 ? <div className="who-cal-pin" /> : null}
            </div>
          ))}
        </div>
        <div className="who-shine" />
      </div>

      <svg className="who-steth" viewBox="0 0 250 300" fill="none">
        <path
          d="M78 28 C78 8, 118 8, 118 32 V78 C118 118, 78 128, 58 168 C42 200, 58 238, 98 248"
          stroke="#1e3a8a"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M118 32 C118 8, 158 8, 158 28"
          stroke="#00236f"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <circle cx="78" cy="26" r="10" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="4" />
        <circle cx="158" cy="26" r="10" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="4" />
        <circle cx="102" cy="252" r="28" fill="#1e3a8a" />
        <circle cx="102" cy="252" r="16" fill="#eff6ff" />
        <circle cx="102" cy="252" r="7" fill="#00236f" />
      </svg>

      <svg className="who-shield" viewBox="0 0 168 196">
        <path
          d="M84 8 C118 28, 150 28, 156 32 V108 C156 156, 120 180, 84 190 C48 180, 12 156, 12 108 V32 C18 28, 50 28, 84 8Z"
          fill="url(#whoShieldFill)"
        />
        <path
          d="M84 20 C112 36, 140 36, 146 40 V106 C146 146, 116 166, 84 176 C52 166, 22 146, 22 106 V40 C28 36, 56 36, 84 20Z"
          fill="url(#whoShieldInner)"
        />
        <circle cx="84" cy="108" r="38" fill="#1e3a8a" />
        <circle cx="84" cy="108" r="30" fill="#3b82f6" />
        <path d="M70 108 L80 118 L100 94" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="whoShieldFill" x1="12" y1="8" x2="156" y2="190">
            <stop stopColor="#93c5fd" />
            <stop offset="1" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="whoShieldInner" x1="22" y1="20" x2="146" y2="176">
            <stop stopColor="#dbeafe" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>

      <svg className="who-shield-sm" viewBox="0 0 92 108">
        <path
          d="M46 4 C66 16, 82 16, 86 18 V58 C86 84, 66 98, 46 104 C26 98, 6 84, 6 58 V18 C10 16, 26 16, 46 4Z"
          fill="url(#whoSmFill)"
        />
        <path d="M46 34 V74 M26 54 H66" stroke="white" strokeWidth="10" strokeLinecap="round" />
        <defs>
          <linearGradient id="whoSmFill" x1="6" y1="4" x2="86" y2="104">
            <stop stopColor="#60a5fa" />
            <stop offset="1" stopColor="#00236f" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
