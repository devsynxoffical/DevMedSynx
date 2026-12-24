import React from 'react';

const feed = [
  { payer: 'Aetna PPO', amt: '$2,480', st: 'Clean' },
  { payer: 'BCBS Texas', amt: '$1,120', st: 'Posted' },
  { payer: 'Medicare', amt: '$890', st: 'Submitted' },
  { payer: 'UHC Choice', amt: '$3,240', st: 'Clean' },
  { payer: 'Cigna', amt: '$640', st: 'Posted' },
  { payer: 'Humana', amt: '$1,560', st: 'Scrubbed' },
];

export default function HomeHeroScene() {
  return (
    <div className="home-hero-scene" aria-hidden="true">
      <div className="home-hero-glow" />
      <div className="home-console">
        <div className="home-console-bar">
          <span>Payer Feed</span>
          <em><i /> Live</em>
        </div>
        <div className="home-feed">
          <div className="home-feed-track">
            {[0, 1].map((copy) => (
              <ul key={copy}>
                {feed.map((row) => (
                  <li key={`${copy}-${row.payer}`}>
                    <b>{row.payer}</b>
                    <span>{row.amt}</span>
                    <em>{row.st}</em>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <div className="home-kpis">
          <div>
            <span>Clean Rate</span>
            <strong>99.2%</strong>
          </div>
          <div>
            <span>Velocity</span>
            <strong>2.4 days</strong>
          </div>
          <div>
            <span>Revenue Lift</span>
            <strong>+32.4%</strong>
          </div>
        </div>
        <svg className="home-spark" viewBox="0 0 320 56" fill="none">
          <path
            className="home-spark-line"
            d="M0 40 L28 36 L52 38 L78 22 L104 28 L132 12 L158 18 L186 8 L214 16 L242 10 L270 14 L300 6 L320 10"
            stroke="#93c5fd"
            strokeWidth="2"
          />
        </svg>
      </div>
      <div className="home-chip home-chip-a">$42,800 · +12%</div>
      <div className="home-chip home-chip-b">HIPAA</div>
    </div>
  );
}
