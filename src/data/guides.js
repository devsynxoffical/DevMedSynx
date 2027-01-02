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
      {
        h: 'What payment posting services include',
        bullets: [
          'Daily ERA 835 auto-posting with manual review of every exception',
          'Manual posting of paper EOBs, patient payments and lockbox deposits',
          'Contractual adjustments checked against your fee schedule',
          'Zero-pay and denial lines routed to denial management the same day',
          'Unapplied cash, credit balances and refunds worked to zero',
          'Daily reconciliation of posted totals to the bank deposit',
        ],
      },
      {
        h: 'Auto-posting vs manual posting',
        p: [
          'Most payers send ERAs that a practice management system can auto-post, but auto-posting only handles clean lines. Partial payments, takebacks, bundled lines and claims that do not match are left in an exception queue. Outsourced payment posting services work that queue every day, which is where underpayments and hidden denials are found.',
        ],
      },
      {
        h: 'How much payment posting services cost',
        p: [
          'Payment posting is usually included in a full medical billing service priced as a percentage of collections. As a standalone service it is often priced per transaction or as a monthly fee based on volume. We quote after reviewing your remittance volume and payer mix.',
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
      {
        h: 'Medical SEO in Austin and across Texas',
        p: [
          'As a Texas healthcare SEO company, we build local SEO for medical practices in Austin, Dallas, Fort Worth, Houston, San Antonio and El Paso. Each market gets its own location page and Google Business Profile, because patients in Houston and patients in Austin see different map results.',
          'DevMedSynx works with practices across Texas. Austin, Fort Worth, Dallas and Houston are competitive markets where the map pack decides which practice gets the call. Local medical SEO there means one optimized Google Business Profile per location, location pages with real directions and insurance details, and reviews that keep coming in.',
        ],
      },
      {
        h: 'SEO for orthopedic practices, surgeons and med spas',
        bullets: [
          'Orthopedic SEO: one page per procedure and condition, such as knee replacement, rotator cuff repair and spine care',
          'Surgeon SEO: surgeon profile pages with credentials, procedures and reviews, linked from each procedure page',
          'Med spa SEO: treatment pages, pricing guidance and local map rankings for each service',
          'SEO for doctors and medical professionals: condition pages patients search before they book',
          'Structured data for physicians, medical clinics and FAQs on every key page',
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
      {
        h: 'Neurology CPT codes billed most often',
        bullets: [
          '95885 to 95887: needle EMG performed with nerve conduction studies',
          '95907 to 95913: nerve conduction studies, by the number of studies performed',
          '95816 and 95819: routine EEG, awake or awake and asleep',
          '95700 to 95726: long-term EEG setup, monitoring and review by duration',
          '64615 with J0585: chemodenervation for chronic migraine with onabotulinumtoxinA units',
          '99204 to 99215: new and established patient visits leveled by MDM or time',
        ],
      },
      {
        h: 'Neurology billing service vs billing software',
        p: [
          'Neurology medical billing software submits claims, but it does not read a study report, check frequency limits or follow up a Botox authorization. A neurology billing and coding service does that work, then posts payments and appeals denials, so the practice is paid for every study it performs.',
        ],
      },
      {
        h: 'Neurology patient billing and invoicing',
        p: [
          'Patient invoicing in neurology starts only after the primary and secondary payers have paid, because studies and drug claims often adjust after the first remit. We work inside your existing EHR and practice management software, post every ERA, and send patient statements that match the explanation of benefits, with payment plans for high deductibles.',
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

  'internal-medicine': {
    title: 'Internal medicine billing services: E/M and chronic care',
    sections: [
      {
        h: 'Getting office visit levels right',
        p: [
          'Internal medicine revenue rests on office E/M visits. Since 2021, levels 99202 to 99215 are chosen by medical decision making or total time on the date of service, not by history and exam bullets. Under-coding complex patients is as common as over-coding simple ones, and both cost money.',
          'Medicare add-on code G2211 pays extra for visits that are part of ongoing care of a serious or complex condition. It is often missed.',
        ],
      },
      {
        h: 'Revenue internists often leave unbilled',
        bullets: [
          'Annual wellness visits (G0438, G0439) billed with a problem visit and modifier 25 when both are documented',
          'Chronic care management (99490 and related codes) for patients with two or more chronic conditions',
          'Transitional care management (99495, 99496) after a hospital discharge',
          'Advance care planning (99497) during a visit',
          'In-office labs, ECGs and screenings linked to the right diagnosis',
        ],
      },
    ],
  },
  pediatrics: {
    title: 'Pediatric billing services: well visits and vaccines',
    sections: [
      {
        h: 'Preventive visits and sick visits',
        p: [
          'Well-child visits use preventive codes by age (99381 to 99385 new, 99391 to 99395 established). When a real problem is addressed in the same visit, a separate problem E/M can be billed with modifier 25 if the note supports it. Developmental and behavioral screenings (such as 96110 and 96127) are billed in addition.',
        ],
      },
      {
        h: 'Vaccine billing',
        p: [
          'Vaccine administration with physician or qualified provider counseling uses 90460 and 90461, billed per component. Without counseling, 90471 to 90474 apply. Vaccines from the Vaccines for Children program are billed for administration only, since the practice did not pay for the vaccine.',
        ],
      },
      {
        h: 'Common pediatric billing issues',
        bullets: [
          'Medicaid and CHIP plans with their own rules and managed care carve-outs',
          'Newborn care codes (99460 to 99463) and coverage under the mother until the baby is enrolled',
          'Wrong vaccine admin code for the number of components',
          'Screenings and preventive services missing from the claim',
        ],
      },
    ],
  },
  'nurse-practitioner': {
    title: 'Nurse practitioner billing: NPI, incident-to and split visits',
    sections: [
      {
        h: 'Billing under the NP\'s own NPI',
        p: [
          'Nurse practitioners can bill Medicare under their own NPI, paid at 85% of the physician fee schedule. Many commercial plans and Medicaid programs follow their own rates. Each NP must be credentialed and enrolled with every payer before their visits can be billed under their name.',
        ],
      },
      {
        h: 'Incident-to and split/shared visits',
        p: [
          'In the office, incident-to billing lets an NP follow-up visit be billed under the supervising physician at 100%, but only when the physician started the plan of care, is on site providing direct supervision, and the visit is not for a new problem. In hospitals and facilities, split/shared visits are billed by whoever performed the substantive portion, with modifier FS.',
          'Incident-to rules are a common audit target. When the requirements are not met, the visit should be billed under the NP\'s NPI.',
        ],
      },
    ],
  },
  'general-surgery': {
    title: 'General surgery billing services: globals and modifiers',
    sections: [
      {
        h: 'Global surgical periods',
        p: [
          'Most surgical codes carry a global period of 0, 10 or 90 days. Routine post-op visits during that time are included in the surgery payment. Work outside the global package can be billed, but only with the right modifier and documentation.',
        ],
      },
      {
        h: 'Modifiers general surgeons need',
        bullets: [
          '57: the visit where the decision for a major surgery was made',
          '24: an unrelated E/M during the post-op period',
          '58: a staged or planned related procedure during the global period',
          '78: an unplanned return to the operating room for a complication',
          '79: an unrelated procedure during the global period',
          '51 and 59 or X modifiers: multiple and distinct procedures',
          '80, 82 or AS: assistant at surgery',
        ],
      },
    ],
  },
  'orthopedic-surgery': {
    title: 'Orthopedic surgery billing: procedures, implants and globals',
    sections: [
      {
        h: 'Where orthopedic surgery claims fail',
        p: [
          'Orthopedic surgery claims carry high dollar values and many details: laterality, multiple procedures in one session, arthroscopy codes that bundle under NCCI edits, fracture care with global periods, and implants. A missing RT, LT or 50 modifier is enough to deny a five-figure claim.',
        ],
      },
      {
        h: 'Key checks before submission',
        bullets: [
          'Prior authorization matched to the procedure performed, not only the one scheduled',
          'Arthroscopic procedures checked against NCCI bundling edits',
          'Laterality and bilateral modifiers on every line',
          'Global period tracking for post-op visits and complications',
          'Assistant surgeon and co-surgeon billing where payers allow it',
        ],
      },
    ],
  },
  orthopedics: {
    title: 'Orthopedic billing services for clinic care',
    sections: [
      {
        h: 'Non-surgical orthopedic billing',
        p: [
          'Most orthopedic clinic revenue comes from office visits, in-office X-rays, joint injections, bracing and casting. Each has its own rules: injections (20610, 20611) depend on joint size and whether imaging guidance was used, drugs need J-code units, and in-office imaging must be billed as global or split into 26 and TC correctly.',
        ],
      },
      {
        h: 'Common orthopedic clinic denials',
        bullets: [
          'Hyaluronic acid injections without documented failed conservative therapy',
          'Ultrasound guidance billed separately when the code already includes it',
          'Braces (L-codes) without DME supplier enrollment or proper documentation',
          'MRI and advanced imaging without prior authorization',
          'Visits on the same day as an injection without modifier 25 support',
        ],
      },
    ],
  },
  'plastic-surgery': {
    title: 'Plastic surgery billing: cosmetic vs reconstructive',
    sections: [
      {
        h: 'Medical necessity is the dividing line',
        p: [
          'Insurance covers reconstructive surgery that restores function or repairs damage from injury, disease or congenital defects. It does not cover cosmetic procedures. Procedures like breast reduction, blepharoplasty and panniculectomy can be either, so payers ask for prior authorization with photos, measurements and documented symptoms.',
          'Federal law (the Women\'s Health and Cancer Rights Act) requires most group plans that cover mastectomy to cover breast reconstruction.',
        ],
      },
      {
        h: 'How plastic surgery practices protect revenue',
        bullets: [
          'Prior authorization packets with photos and payer criteria checked before scheduling',
          'Clear separation of cosmetic and covered components on the same date',
          'Self-pay pricing, deposits and payment collected before cosmetic procedures',
          'Appeals with documentation when reconstructive cases are denied as cosmetic',
        ],
      },
    ],
  },
  rheumatology: {
    title: 'Rheumatology billing services: infusions and biologics',
    sections: [
      {
        h: 'Why rheumatology billing is drug-heavy',
        p: [
          'Rheumatology practices that infuse biologics bill high-cost drugs under J-codes, with units calculated from the dose given and wastage reported. Most biologics require prior authorization and often step therapy, and authorizations expire, so tracking them by patient and drug is essential.',
        ],
      },
      {
        h: 'Common rheumatology billing checks',
        bullets: [
          'Infusion administration codes (initial, sequential, additional hours) in the right order',
          'Drug units and JW or JZ wastage modifiers on every drug line',
          'Authorization renewals tracked before the next infusion date',
          'Diagnosis codes that meet each payer\'s drug policy',
          'Joint injections and in-office labs billed alongside visits correctly',
        ],
      },
    ],
  },
  'allergy-immunology': {
    title: 'Allergy billing services: testing and immunotherapy',
    sections: [
      {
        h: 'Allergy testing codes',
        p: [
          'Skin testing is billed per test: 95004 for percutaneous (scratch or prick) tests and 95024 for intradermal tests, with the number of tests as units. Payers set annual unit limits, so the count must match the documented test panel.',
        ],
      },
      {
        h: 'Immunotherapy billing',
        bullets: [
          '95115 and 95117: allergy shot administration, one or multiple injections',
          '95165: preparation of antigen extract, billed per dose prepared',
          'Units per vial and payer limits on doses per year',
          'Visits on injection days billed only when a separate problem is addressed',
          'Biologics for asthma and allergy with prior authorization and J-code units',
        ],
      },
    ],
  },
  'pain-management': {
    title: 'Pain management billing services: injections and LCDs',
    sections: [
      {
        h: 'Why pain management claims get audited',
        p: [
          'Interventional pain procedures such as epidural steroid injections, facet joint injections and radiofrequency ablation are covered under Medicare LCDs with strict rules: documented pain scores, failed conservative care, diagnostic block results and frequency limits. Missing any of these leads to denials or recoupments.',
        ],
      },
      {
        h: 'Key pain management billing checks',
        bullets: [
          'Imaging guidance billed only when not already included in the procedure code',
          'Levels and laterality matching the procedure note',
          'Frequency limits for repeat injections and ablations',
          'Prior authorization for procedures and spinal cord stimulator trials',
          'Drug testing codes (80305 to 80307, G0480 to G0483) supported by the treatment plan',
        ],
      },
    ],
  },
  'gynecology-obstetrics': {
    title: 'OB GYN billing services: maternity and well-woman care',
    sections: [
      {
        h: 'Global maternity billing',
        p: [
          'Routine obstetric care is billed as a global package: 59400 for vaginal delivery, 59510 for cesarean and 59610 or 59618 for VBAC attempts. The package includes antepartum visits, delivery and postpartum care. When a patient changes practices or insurance during pregnancy, the package is split into antepartum, delivery and postpartum codes instead.',
        ],
      },
      {
        h: 'Common OB GYN billing issues',
        bullets: [
          'High-risk visits and complications billed outside the global package without support',
          'Obstetric ultrasounds (76801, 76805, 76811) with the right diagnosis and trimester',
          'Well-woman preventive visits combined with problem visits using modifier 25',
          'Contraceptive device insertion billed with the device supply code',
          'Patient changing insurance mid-pregnancy',
        ],
      },
    ],
  },
  'reproductive-endocrinology': {
    title: 'Fertility billing services: coverage and self-pay',
    sections: [
      {
        h: 'Insurance coverage varies by state and plan',
        p: [
          'Some states require certain plans to cover infertility diagnosis or treatment, while many plans exclude IVF. Diagnostic workups, monitoring and some medications may be covered even when IVF itself is not. Verifying benefits for each stage before treatment starts prevents surprise bills.',
        ],
      },
      {
        h: 'What a fertility billing team manages',
        bullets: [
          'Detailed benefit checks for diagnostic, IUI and IVF services',
          'Self-pay packages, deposits and payment plans for non-covered cycles',
          'Embryology and lab codes billed to the right party',
          'Fertility benefit managers and specialty carve-out plans',
          'Clear patient estimates before each cycle',
        ],
      },
    ],
  },
  psychiatry: {
    title: 'Psychiatry billing services: E/M with psychotherapy',
    sections: [
      {
        h: 'How psychiatry visits are coded',
        p: [
          'Psychiatrists often provide medication management and psychotherapy in one visit. That is billed as an E/M code plus a psychotherapy add-on (90833, 90836 or 90838) based on therapy time, which must be documented separately from the E/M work. Initial evaluations use 90792 when medical services are included.',
        ],
      },
      {
        h: 'Other psychiatry billing areas',
        bullets: [
          'Interactive complexity (90785) when communication barriers are documented',
          'Collaborative care management (99492 to 99494) with primary care',
          'TMS therapy (90867 to 90869) with prior authorization',
          'Telehealth visits with the right place of service and modifiers',
          'Behavioral health carve-out plans with separate payers',
        ],
      },
    ],
  },
  'emergency-medicine': {
    title: 'Emergency medicine billing services',
    sections: [
      {
        h: 'ED visit levels and critical care',
        p: [
          'Emergency department visits (99281 to 99285) are leveled by medical decision making. Time does not set the level. Critical care (99291, 99292) is billed by documented time spent on a critically ill patient, excluding separately billed procedures. Procedures such as laceration repairs and splinting can be billed with the visit using modifier 25.',
        ],
      },
      {
        h: 'Emergency medicine revenue challenges',
        bullets: [
          'High volume of self-pay and underinsured patients',
          'Out-of-network claims under the No Surprises Act and its dispute process',
          'Documentation that supports the MDM level for every chart',
          'Professional claims kept separate from facility claims',
          'Fast charge capture across shifts and providers',
        ],
      },
    ],
  },
  anesthesiology: {
    title: 'Anesthesia billing services: units, time and modifiers',
    sections: [
      {
        h: 'How anesthesia payment is calculated',
        p: [
          'Anesthesia is paid as base units for the procedure plus time units, multiplied by the payer\'s conversion factor. Time usually counts in 15-minute units from when the anesthesia provider starts preparing the patient until the patient is safely handed off. Accurate start and stop times are the core of anesthesia billing.',
        ],
      },
      {
        h: 'Anesthesia modifiers that decide payment',
        bullets: [
          'AA: anesthesia performed personally by the anesthesiologist',
          'QK: medical direction of two to four concurrent cases',
          'QX, QY, QZ: CRNA services with or without medical direction',
          'P1 to P6: patient physical status',
          'Qualifying circumstances codes for extreme age or emergency',
          'Post-op pain blocks billed separately when documented as distinct',
        ],
      },
    ],
  },
};
