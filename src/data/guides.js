// Long-form guide sections for the highest-demand pages.
// Keyed by service or specialty slug. Rendered on the page, in llms-full.txt,
// and kept factual: no invented clients, numbers or guarantees.

export const serviceGuides = {
  'medical-billing': {
    title: 'Medical billing services: a complete guide for practices',
    sections: [
      {
        h: 'What does a medical billing company do?',
        p: [
          'A medical billing company turns each patient visit into a paid claim. The work starts before the visit with insurance eligibility and benefits checks, continues with charge entry and claim scrubbing, and ends only when the payer and the patient have paid their share.',
          'Between those points sit the tasks that decide your cash flow: fixing clearinghouse rejections the same day, following up on unpaid claims before timely-filing limits pass, appealing denials with the right documentation, and sending clear patient statements.',
        ],
      },
      {
        h: 'In-house billing vs outsourced medical billing',
        p: [
          'In-house billing gives you direct control, but it also means hiring, training and covering billers, paying for software and clearinghouse fees, and absorbing the cost when a key person leaves. Outsourced medical billing replaces those fixed costs with a percentage of collections and a team that already knows payer rules.',
          'The right choice depends on four numbers from your own claims: clean claim rate, denial rate, days in A/R and net collection rate. A free billing audit compares them with what an outsourced team targets.',
        ],
      },
      {
        h: 'How much do medical billing services cost?',
        p: [
          'Most medical billing companies charge a percentage of collections. Market rates often sit between 4% and 8%, depending on specialty, claim volume, payer mix and how much of the revenue cycle is included. Some vendors add setup fees, minimums or separate charges for credentialing and patient billing, so compare the full scope, not only the rate.',
        ],
      },
      {
        h: 'What to look for in a medical billing partner',
        bullets: [
          'Experience with your specialty and its payer rules, modifiers and attachments',
          'Published targets for clean claim rate and days in A/R, reported weekly',
          'A named team, not a shared inbox, with clear ownership of every claim',
          'HIPAA safeguards: Business Associate Agreement, access controls, audit trails',
          'Work inside your existing EHR and practice management system',
          'A parallel cutover plan so claims never stop during the switch',
        ],
      },
    ],
  },
  'revenue-cycle-management': {
    title: 'Revenue cycle management explained',
    sections: [
      {
        h: 'The three stages of the revenue cycle',
        p: [
          'Front end: scheduling, patient registration, insurance eligibility, benefits and prior authorization. Most denials start here, when coverage or authorization was never confirmed.',
          'Mid cycle: clinical documentation, charge capture and medical coding. CPT, ICD-10 and HCPCS codes and modifiers must match the note, or the claim is downcoded or denied.',
          'Back end: claim submission, payer follow-up, denial management and appeals, payment posting from ERAs and EOBs, patient statements and collections.',
        ],
      },
      {
        h: 'RCM KPIs every practice should track',
        bullets: [
          'Clean claim rate: share of claims accepted on first submission',
          'Denial rate by reason code, so root causes can be fixed',
          'Days in A/R: how long revenue waits to be collected',
          'A/R over 90 days as a share of total A/R',
          'Net collection rate: what you collected versus what you could collect',
          'Cost to collect: what the billing operation costs per dollar collected',
        ],
      },
      {
        h: 'When to outsource revenue cycle management',
        p: [
          'Practices usually outsource RCM when A/R keeps growing, denials repeat for the same reasons, billing staff turnover interrupts cash flow, or a new location or provider is added faster than the back office can scale. An outsourced RCM partner brings a full team, documented processes and weekly reporting without adding headcount.',
        ],
      },
    ],
  },
  'virtual-medical-assistant': {
    title: 'Hiring a virtual medical assistant: what to know',
    sections: [
      {
        h: 'What tasks can a virtual medical assistant handle?',
        bullets: [
          'Appointment scheduling, rescheduling, waitlists and no-show follow-up',
          'Insurance eligibility checks and prior authorization paperwork',
          'Prescription refill requests routed to the provider for approval',
          'Patient portal messages and inbox triage by your rules',
          'Referral packets, records requests and lab result routing',
          'Documentation support and after-visit summaries',
        ],
      },
      {
        h: 'Virtual medical assistant vs in-office medical assistant',
        p: [
          'An in-office MA rooms patients, takes vitals and assists with procedures. A virtual medical assistant handles the administrative work behind the visit from a secure remote setup. Many practices keep clinical MAs on site and move the admin queue to a virtual assistant, so the on-site team spends its time with patients.',
        ],
      },
      {
        h: 'Is a virtual medical assistant HIPAA compliant?',
        p: [
          'It can be, when the provider signs a Business Associate Agreement, gives each assistant a unique login with least-privilege access, uses encrypted connections and keeps an audit trail. Ask any vendor how access is granted, monitored and removed before go-live.',
        ],
      },
    ],
  },
  'medical-coding': {
    title: 'Medical coding services: accuracy that pays',
    sections: [
      {
        h: 'Why coding accuracy decides reimbursement',
        p: [
          'Every claim is built from codes: CPT and HCPCS for what was done, ICD-10-CM for why, and modifiers for how. When the code set does not match the documentation, the payer downcodes, denies or later recoups the payment in an audit. Under-coding is just as costly: it leaves earned revenue unbilled on every visit.',
        ],
      },
      {
        h: 'What a coding review checks',
        bullets: [
          'E/M level supported by medical decision making or documented time',
          'Diagnosis codes linked to each procedure to show medical necessity',
          'NCCI edits and mutually exclusive code pairs before submission',
          'Modifiers 25, 59, XS, XU, 26 and TC used only when the note supports them',
          'LCD and NCD coverage rules for Medicare claims',
          'Global surgery periods and post-op visits',
        ],
      },
      {
        h: 'Certified coders vs software-only coding',
        p: [
          'Coding software speeds up suggestions, but it cannot judge whether the note supports a level of service or a modifier. Certified coders (AAPC or AHIMA credentials) review the documentation, query the provider when something is missing, and feed denial patterns back into coding rules.',
        ],
      },
    ],
  },
  credentialing: {
    title: 'Provider credentialing and payer enrollment guide',
    sections: [
      {
        h: 'What is medical credentialing?',
        p: [
          'Credentialing verifies a provider\'s education, training, licenses, board certification and work history. Payer enrollment then links that provider to each insurance plan so claims can be paid. Without both, claims are denied as out of network or from an unenrolled provider, even when the care was correct.',
        ],
      },
      {
        h: 'How long does provider credentialing take?',
        p: [
          'Commercial payers often take 60 to 120 days, and some take longer. Medicare enrollment through PECOS is usually faster but still needs complete, consistent data. Starting before the provider\'s first day, keeping the CAQH profile current and following up on every application weekly are the best ways to avoid months of unbillable visits.',
        ],
      },
      {
        h: 'What a credentialing service handles',
        bullets: [
          'CAQH ProView profile setup, attestation and re-attestation',
          'NPI, PECOS and Medicaid enrollment',
          'Commercial payer applications and contract follow-up',
          'Hospital privileges and group linking',
          'Re-credentialing reminders and license or DEA expiration tracking',
        ],
      },
    ],
  },
  'virtual-receptionist': {
    title: 'Virtual medical receptionist: how it works',
    sections: [
      {
        h: 'What a virtual medical receptionist does',
        p: [
          'A virtual medical receptionist answers calls for your practice by name, books and reschedules appointments in your system, verifies basic insurance details, takes messages and routes urgent calls by your rules. Patients reach a trained person instead of voicemail, and the front desk is not pulled away from patients in the room.',
        ],
      },
      {
        h: 'Why missed calls cost practices patients',
        p: [
          'Many new patients call the next practice on their list when nobody answers. Every missed call during lunch, peak hours or after hours can be a lost appointment. Live call coverage, overflow answering and after-hours booking keep the schedule full.',
        ],
      },
      {
        h: 'What to ask before hiring a virtual receptionist service',
        bullets: [
          'Are calls answered by trained staff in your practice\'s name?',
          'Can they book directly in your scheduling system?',
          'How are urgent and clinical calls escalated?',
          'Is there a Business Associate Agreement and HIPAA training?',
          'What call reports will you receive each week?',
        ],
      },
    ],
  },
  'payment-posting': {
    title: 'Payment posting: where denials are caught',
    sections: [
      {
        h: 'Why payment posting matters',
        p: [
          'Payment posting records every payer and patient payment against the right claim line. Done well, it shows which claims were underpaid, which adjustments were contractual and which were denials hiding as zero-dollar payments. Done late or in bulk, those signals disappear and A/R looks healthier than it is.',
        ],
      },
      {
        h: 'ERA vs EOB posting',
        p: [
          'Electronic remittance advice (ERA, the 835 file) can be auto-posted, but every exception still needs a person: unmatched claims, partial payments, takebacks and denial codes. Paper EOBs need manual posting from the scanned document. Both should be reconciled to the bank deposit every day.',
        ],
      },
      {
        h: 'What a posting team should flag',
        bullets: [
          'Underpayments against your contracted fee schedule',
          'Denial codes (CARC and RARC) that need follow-up or appeal',
          'Secondary claims ready to bill after the primary pays',
          'Patient balances ready for statements',
          'Payer recoupments and offsets',
        ],
      },
    ],
  },
  'healthcare-seo': {
    title: 'Healthcare SEO: how practices get found',
    sections: [
      {
        h: 'Why SEO matters for medical practices',
        p: [
          'Patients search for a condition, a treatment or a specialist near them before they call. If your practice is not in the map results and the first organic results, those patients book elsewhere. Healthcare SEO makes sure your services, locations and providers are clear to Google and to AI assistants that answer health questions.',
        ],
      },
      {
        h: 'Local SEO for doctors',
        bullets: [
          'A complete, verified Google Business Profile for every location',
          'The same name, address and phone number on the website and directories',
          'One page per service and per location, written for patients',
          'Real patient reviews, requested and answered compliantly',
          'Fast, mobile-friendly pages with structured data',
        ],
      },
      {
        h: 'HIPAA and medical marketing',
        p: [
          'Marketing tools must not capture protected health information. That rules out some tracking pixels on patient forms and portal pages. A healthcare SEO partner should set up analytics and conversion tracking that measure results without exposing PHI.',
        ],
      },
    ],
  },
};

export const specialtyGuides = {
  'mental-health-counseling': {
    title: 'Mental health billing services: what therapists need to know',
    sections: [
      {
        h: 'Common mental health billing codes',
        bullets: [
          '90791: psychiatric diagnostic evaluation (intake)',
          '90832: psychotherapy, 16 to 37 minutes',
          '90834: psychotherapy, 38 to 52 minutes',
          '90837: psychotherapy, 53 minutes or more',
          '90846 and 90847: family psychotherapy without or with the patient',
          '90853: group psychotherapy',
          '90839 and 90840: psychotherapy for crisis',
        ],
      },
      {
        h: 'Why behavioral health claims get denied',
        p: [
          'The most common causes are a session time that does not match the code, missing or expired authorizations, a provider who is not credentialed with the plan, telehealth billed with the wrong place of service or modifier, and plans that carve out behavioral health to a separate administrator. Each one is preventable with eligibility checks and documentation review before the claim is sent.',
        ],
      },
      {
        h: 'Billing for therapy practices and group practices',
        p: [
          'Solo therapists need clean claims and quick follow-up. Group practices also need provider enrollment for every clinician, supervision and incident-to rules where they apply, and reports by provider. A mental health billing service handles both, so clinicians spend their time in session instead of on hold with payers.',
        ],
      },
    ],
  },
  cardiology: {
    title: 'Cardiology billing services: where revenue leaks',
    sections: [
      {
        h: 'Why cardiology billing is complex',
        p: [
          'Cardiology mixes office E/M, diagnostic testing, interventional procedures and device monitoring in one practice. Many services split into a professional component (modifier 26) and a technical component (TC), and procedures carry global periods. Each layer is a place where revenue is lost when coding follows habit instead of the record.',
        ],
      },
      {
        h: 'Common cardiology billing issues',
        bullets: [
          'Echocardiography and stress tests billed without the right component modifier',
          'Missing prior authorization for nuclear imaging and advanced testing',
          'Cath lab procedures coded without full documentation of vessels and devices',
          'Device interrogation and remote monitoring billed outside allowed intervals',
          'E/M visits inside a global period billed without modifier 24 or 25 support',
        ],
      },
      {
        h: 'What a cardiology billing team should report',
        p: [
          'Denials by test type and payer, authorization turnaround, A/R by procedure category and underpayments against contracted rates. Those numbers show whether the problem is the front desk, the coding or the payer.',
        ],
      },
    ],
  },
  dermatology: {
    title: 'Dermatology billing services: getting procedures paid',
    sections: [
      {
        h: 'Dermatology coding challenges',
        p: [
          'Dermatology claims depend on details: lesion size, anatomical site, excision versus shave versus destruction, and benign versus malignant pathology. Biopsies, Mohs surgery and repairs each follow their own rules, and cosmetic services must be separated from medically necessary care.',
        ],
      },
      {
        h: 'Frequent dermatology denials',
        bullets: [
          'Excision billed before pathology confirmed benign or malignant',
          'Missing modifier 25 when a procedure and a significant E/M happen the same day',
          'Multiple lesions without distinct site documentation and modifiers',
          'Cosmetic procedures submitted to insurance',
          'Mohs stages and repairs without complete documentation',
        ],
      },
    ],
  },
  gastroenterology: {
    title: 'Gastroenterology billing services: screening vs diagnostic',
    sections: [
      {
        h: 'The screening colonoscopy problem',
        p: [
          'A colonoscopy that starts as a preventive screening and finds a polyp changes how it is billed. Medicare and commercial plans use different codes and modifiers (such as G0121, G0105, modifier PT or 33), and patient cost sharing depends on getting this right. Errors lead to denials and surprised patients.',
        ],
      },
      {
        h: 'Other GI billing issues',
        bullets: [
          'Anesthesia for endoscopy billed without medical necessity support',
          'Multiple endoscopic procedures in one session without the right sequencing',
          'Pathology linked to the wrong procedure line',
          'Prior authorization for advanced procedures and capsule studies',
          'Ambulatory surgery center versus office place of service',
        ],
      },
    ],
  },
  neurology: {
    title: 'Neurology billing services: studies and complex visits',
    sections: [
      {
        h: 'What makes neurology billing different',
        p: [
          'Neurology practices bill high-complexity E/M visits alongside diagnostic studies such as EEG, EMG and nerve conduction studies, plus chemodenervation like Botox for migraine. Studies are often split into professional and technical components, and drug administration requires the drug, the units and the wastage to be documented.',
        ],
      },
      {
        h: 'Common neurology denials',
        bullets: [
          'EMG and nerve conduction studies billed outside payer frequency limits',
          'Botox for chronic migraine without documented prior treatment history',
          'Drug units or wastage (JW or JZ modifier) missing on the claim',
          'Long-term EEG monitoring without required time documentation',
          'E/M level not supported by medical decision making',
        ],
      },
    ],
  },
  'hematology-oncology': {
    title: 'Oncology billing services: infusion and drug billing',
    sections: [
      {
        h: 'Why oncology billing carries high risk',
        p: [
          'Oncology claims are high dollar. Chemotherapy and infusion administration codes follow a hierarchy, drug units must match the dose given, and most therapies need prior authorization. A single unit error on a biologic can cost thousands of dollars per claim.',
        ],
      },
      {
        h: 'Key oncology billing checks',
        bullets: [
          'Initial, sequential and concurrent infusion codes in the right order',
          'J-code units calculated from the administered dose, with wastage reported',
          'Prior authorization matched to the drug, dose and cycle',
          'Diagnosis codes that support each drug under payer policy',
          'Buy-and-bill margins and underpayments tracked by drug',
        ],
      },
    ],
  },
  urology: {
    title: 'Urology billing services: in-office procedures',
    sections: [
      {
        h: 'Urology billing at a glance',
        p: [
          'Urology practices combine office visits with in-office procedures such as cystoscopy, urodynamics and prostate biopsies, plus surgical cases with global periods. Many in-office procedures include supplies or imaging that must be billed correctly, and some drugs for prostate cancer need prior authorization.',
        ],
      },
      {
        h: 'Common urology billing errors',
        bullets: [
          'Cystoscopy billed separately when bundled with another procedure',
          'Urodynamics components billed without the full study documented',
          'Ultrasound guidance not linked to the biopsy it supported',
          'Global period visits billed without the right modifier',
          'Injectable drugs billed without authorization or correct units',
        ],
      },
    ],
  },
  radiology: {
    title: 'Radiology billing services: professional and technical',
    sections: [
      {
        h: 'Professional vs technical component',
        p: [
          'Radiology services split into a professional component (the interpretation, modifier 26) and a technical component (the equipment and staff, modifier TC). Who bills which part depends on whether the radiologist reads for a hospital, an imaging center or their own practice. Billing the global code when only one component applies leads to denials or overpayment recoupments.',
        ],
      },
      {
        h: 'Common radiology billing issues',
        bullets: [
          'Missing prior authorization for CT, MRI and PET studies',
          'Contrast and without-contrast codes that do not match the report',
          'Diagnosis codes that do not support medical necessity',
          'Multiple procedure payment reductions not reconciled',
          'Reads billed twice across hospital and group accounts',
        ],
      },
    ],
  },
};
