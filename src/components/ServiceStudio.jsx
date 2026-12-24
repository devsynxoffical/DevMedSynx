import React from 'react';

const lanes = [
  { t: 'Encounter', s: 'READY' },
  { t: 'Scrub', s: 'CLEAN' },
  { t: 'Payer', s: 'PEND' },
  { t: 'Posted', s: '$1,240' },
];

function BillingScene() {
  return (
    <div className="svc-studio svc-studio-billing">
      <div className="svc-studio-bar">
        <i /><i /><i />
        <span>Claim lane</span>
      </div>
      <ul className="svc-lanes">
        {lanes.map((row) => (
          <li key={row.t}>
            <span>{row.t}</span>
            <b>{row.s}</b>
          </li>
        ))}
      </ul>
      <div className="svc-studio-beam" aria-hidden="true" />
    </div>
  );
}

function AssistantScene() {
  return (
    <div className="svc-studio svc-studio-grid">
      <div className="svc-cal">
        <p>This week</p>
        <div className="svc-cal-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className={i === 2 || i === 5 ? 'on' : ''} />
          ))}
        </div>
      </div>
      <div className="svc-inbox">
        <p>Inbox</p>
        <i /><i /><i />
      </div>
    </div>
  );
}

function CodingScene() {
  const tiles = ['99214', 'I25.10', '25', 'NCCI'];
  return (
    <div className="svc-studio svc-studio-codes">
      {tiles.map((code) => (
        <span key={code}>{code}</span>
      ))}
    </div>
  );
}

function PostingScene() {
  return (
    <div className="svc-studio svc-studio-post">
      <div className="svc-era">
        <p>ERA 835</p>
        <strong>$8,420.16</strong>
        <em>posted</em>
      </div>
      <ul>
        <li><span /><b>Primary</b></li>
        <li><span /><b>Adjust</b></li>
        <li><span /><b>Patient</b></li>
      </ul>
    </div>
  );
}

function ReceptionScene() {
  return (
    <div className="svc-studio svc-studio-call">
      <div className="svc-ring" aria-hidden="true" />
      <div className="svc-ring delay" aria-hidden="true" />
      <p>Line 1</p>
      <strong>Answered</strong>
      <span>2 in queue</span>
    </div>
  );
}

function SeoScene() {
  return (
    <div className="svc-studio svc-studio-seo">
      <p>Maps · cardiology near you</p>
      <ol>
        <li className="up">Your practice</li>
        <li>Clinic B</li>
        <li>Clinic C</li>
      </ol>
    </div>
  );
}

function CredentialScene() {
  return (
    <div className="svc-studio svc-studio-cred">
      {['CAQH', 'BCBS', 'Medicare', 'UHC'].map((item, i) => (
        <div key={item} className={i < 3 ? 'done' : 'wait'}>
          <b>{item}</b>
          <span>{i < 3 ? 'Live' : 'Chase'}</span>
        </div>
      ))}
    </div>
  );
}

const scenes = {
  'medical-billing': BillingScene,
  'revenue-cycle-management': BillingScene,
  'virtual-medical-assistant': AssistantScene,
  'medical-coding': CodingScene,
  'payment-posting': PostingScene,
  'virtual-receptionist': ReceptionScene,
  'healthcare-seo': SeoScene,
  credentialing: CredentialScene,
};

export default function ServiceStudio({ slug }) {
  const Scene = scenes[slug] || BillingScene;
  return (
    <div className="relative">
      <div className="absolute inset-4 bg-[#1e3a8a]/15 blur-3xl rounded-full pointer-events-none" />
      <Scene />
    </div>
  );
}
