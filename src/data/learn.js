// Learning center: evergreen reference guides (informational search intent).
// Same shape as posts.js so the article template renders both.
// Keep facts general and verifiable; payer-specific numbers change, so point readers to the contract.

export const guides = [
  {
    slug: 'cpt-90837',
    title: 'CPT 90837: Billing 60-Minute Psychotherapy Sessions Correctly',
    cardTitle: 'CPT 90837 Billing Guide (and 90832, 90834)',
    excerpt: 'Time rules, documentation, add-on codes and telehealth for the most used psychotherapy code.',
    category: 'Coding',
    tagClass: 'bg-[#b6c4ff] text-[#264191]',
    date: '2026-12-29',
    dateLabel: 'Dec 29, 2026',
    readTime: '7 min read',
    image: '/services-hero.webp',
    imageAlt: 'Therapist documenting session time for a psychotherapy claim',
    description: 'CPT 90837 explained: the 53-minute rule, 90832 and 90834 time ranges, add-on codes 90785 and 90838, telehealth billing and documentation that survives audits.',
    links: [
      { to: '/specialties/mental-health-counseling', label: 'Mental health billing services' },
      { to: '/specialties/psychiatry', label: 'Psychiatry billing services' },
      { to: '/learn/claim-denial-codes', label: 'Claim denial codes' },
      { to: '/learn/cpt-99213-vs-99214', label: 'CPT 99213 vs 99214' },
    ],
    sections: [
      {
        heading: 'What CPT 90837 is',
        paragraphs: [
          'CPT 90837 is individual psychotherapy with the patient and/or family member for 60 minutes. Because CPT time rules let a code be reported once the midpoint is passed, 90837 applies to sessions of 53 minutes or more of face-to-face psychotherapy time.',
        ],
      },
      {
        heading: 'Psychotherapy time ranges',
        bullets: [
          '90832: 30 minutes, reported for 16 to 37 minutes',
          '90834: 45 minutes, reported for 38 to 52 minutes',
          '90837: 60 minutes, reported for 53 minutes or more',
          'Under 16 minutes: psychotherapy is not separately reportable',
          '90839 and +90840: psychotherapy for crisis, used instead of the time codes when the session is a crisis',
        ],
      },
      {
        heading: 'Add-on codes used with psychotherapy',
        bullets: [
          '+90785: interactive complexity, when communication factors complicate the session',
          '+90833, +90836, +90838: psychotherapy added to an E/M visit by a prescriber, by time (90838 for 53 minutes or more)',
          'Family therapy uses 90846 (without the patient) or 90847 (with the patient), not 90837',
        ],
      },
      {
        heading: 'Documentation that supports 90837',
        bullets: [
          'Start and stop times, or total psychotherapy minutes, in the note',
          'The therapeutic interventions used and the patient response',
          'The treatment plan goals the session addressed',
          'Why a 60-minute session was clinically needed when the payer asks for it',
        ],
      },
      {
        heading: 'Telehealth and payer rules',
        paragraphs: [
          'Psychotherapy by video is billed with the same codes. Place of service is 02 or 10 depending on where the patient is, and some payers also require modifier 95 (or 93 for audio-only where allowed). Some commercial payers watch 90837 frequency or require authorization after a set number of visits, so check each contract.',
        ],
      },
    ],
    faqs: [
      { q: 'How many minutes is CPT 90837?', a: '90837 is a 60-minute psychotherapy code reported when face-to-face psychotherapy time is 53 minutes or more.' },
      { q: 'What is the difference between 90834 and 90837?', a: '90834 covers 38 to 52 minutes of psychotherapy and 90837 covers 53 minutes or more. The documented time decides which code applies.' },
      { q: 'Can 90837 be billed for telehealth?', a: 'Yes. Use the same code with telehealth place of service 02 or 10 and any modifier the payer requires, such as 95.' },
      { q: 'Does 90837 trigger audits?', a: 'Payers review practices that bill 90837 far more often than peers. Accurate time documentation and medical necessity in each note are the protection.' },
    ],
  },
  {
    slug: 'modifier-25',
    title: 'Modifier 25: When to Use It and How to Avoid Denials',
    cardTitle: 'Modifier 25 Explained: Rules, Examples and Denials',
    excerpt: 'When a same-day E/M visit is significant and separately identifiable, and how to document it so it gets paid.',
    category: 'Modifiers',
    tagClass: 'bg-[#d4e3ff] text-[#004883]',
    date: '2026-12-27',
    dateLabel: 'Dec 27, 2026',
    readTime: '7 min read',
    image: '/coding-banner.webp',
    imageAlt: 'Coder reviewing a visit note for a same-day procedure',
    description: 'Modifier 25 explained: when to append it to an E/M code, documentation that supports it, examples with minor procedures and preventive visits, and how to prevent denials.',
    links: [
      { to: '/services/medical-coding', label: 'Medical coding services' },
      { to: '/learn/modifier-59', label: 'Modifier 59 and X modifiers' },
      { to: '/learn/claim-denial-codes', label: 'Claim denial codes' },
    ],
    sections: [
      {
        heading: 'What modifier 25 means',
        paragraphs: [
          'Modifier 25 is appended to an evaluation and management (E/M) code to show that, on the same day as a procedure or another service, the same provider performed a significant, separately identifiable E/M service. Without it, payers treat the E/M as part of the procedure and deny or bundle it.',
          'The diagnosis does not have to be different. What matters is that the E/M work goes beyond the usual pre- and post-procedure assessment that is already included in the procedure payment.',
        ],
      },
      {
        heading: 'When modifier 25 applies',
        bullets: [
          'A minor procedure (0 or 10 day global) and a separate problem evaluated at the same visit',
          'A new problem worked up on the day of a scheduled procedure',
          'A problem-oriented visit performed during a preventive visit (modifier 25 goes on the problem E/M)',
          'An E/M visit on the same day as a diagnostic test or injection when the visit stands on its own',
        ],
      },
      {
        heading: 'When it does not apply',
        bullets: [
          'The visit only decides to do the minor procedure that was already planned',
          'The decision for a major surgery (90 day global): that uses modifier 57, not 25',
          'Routine pre-procedure history and exam',
          'Procedure codes: modifier 25 belongs on the E/M code only',
        ],
      },
      {
        heading: 'Documentation that supports modifier 25',
        paragraphs: [
          'The note should make the separate E/M obvious: the problem addressed, the history and exam for that problem, and the medical decision making, kept apart from the procedure note. Ask one question: if the procedure had not been done, would this visit still have been billable? If yes, modifier 25 is usually supported.',
        ],
      },
      {
        heading: 'Why modifier 25 claims are denied',
        bullets: [
          'Modifier missing, so the E/M bundles into the procedure (CO-97)',
          'Note does not separate the E/M work from the procedure',
          'Modifier placed on the procedure line instead of the E/M',
          'Payer policy that reduces E/M payment when billed with a procedure',
        ],
      },
    ],
    faqs: [
      { q: 'What is modifier 25 used for?', a: 'It tells the payer that a significant, separately identifiable E/M service was performed by the same provider on the same day as a procedure or other service.' },
      { q: 'Does modifier 25 need a different diagnosis?', a: 'No. The diagnosis can be the same. The E/M work must be significant and beyond the routine work included in the procedure.' },
      { q: 'What is the difference between modifier 25 and modifier 57?', a: 'Modifier 25 is used with minor procedures and other services. Modifier 57 marks an E/M visit where the decision for a major surgery (90 day global) was made.' },
      { q: 'Can modifier 25 be used on a procedure code?', a: 'No. Modifier 25 is only valid on E/M codes.' },
    ],
  },
  {
    slug: 'modifier-59',
    title: 'Modifier 59 and X Modifiers (XE, XS, XP, XU): A Practical Guide',
    cardTitle: 'Modifier 59 vs XE, XS, XP and XU',
    excerpt: 'How distinct procedural service modifiers work with NCCI edits, and when to choose an X modifier instead of 59.',
    category: 'Modifiers',
    tagClass: 'bg-[#d4e3ff] text-[#004883]',
    date: '2026-12-27',
    dateLabel: 'Dec 27, 2026',
    readTime: '7 min read',
    image: '/command-center.webp',
    imageAlt: 'Billing team checking NCCI edits on a claim',
    description: 'Modifier 59 and the X modifiers XE, XS, XP and XU explained: how they bypass NCCI edits, when each applies, documentation required and common audit risks.',
    links: [
      { to: '/services/medical-coding', label: 'Medical coding services' },
      { to: '/learn/modifier-25', label: 'Modifier 25 explained' },
      { to: '/learn/claim-denial-codes', label: 'CO-97 and other denial codes' },
    ],
    sections: [
      {
        heading: 'What modifier 59 does',
        paragraphs: [
          'Modifier 59 identifies a distinct procedural service: a procedure that is normally bundled with another under National Correct Coding Initiative (NCCI) edits but, in this case, was truly separate. It is used only when an edit allows a modifier (modifier indicator 1) and when no more specific modifier fits.',
          'Because it overrides a bundling edit, modifier 59 is one of the most audited modifiers. Using it to get a denied code paid, without documentation of a separate service, is a compliance risk.',
        ],
      },
      {
        heading: 'The four X modifiers',
        bullets: [
          'XE (separate encounter): the service happened at a different encounter on the same date',
          'XS (separate structure): performed on a separate organ or structure',
          'XP (separate practitioner): performed by a different practitioner',
          'XU (unusual non-overlapping service): does not overlap the usual parts of the main service',
        ],
      },
      {
        heading: 'Choosing between 59 and an X modifier',
        paragraphs: [
          'CMS created the X modifiers to give more detail than 59 and encourages their use when one describes the situation. Some commercial payers still expect 59. Check each payer policy, and never append both 59 and an X modifier to the same line.',
        ],
      },
      {
        heading: 'When not to use modifier 59',
        bullets: [
          'On E/M codes: use modifier 25 instead',
          'When a more specific modifier exists, such as RT and LT or anatomical modifiers',
          'When the edit has modifier indicator 0 and cannot be bypassed',
          'When the note does not show a separate site, session or incision',
        ],
      },
    ],
    faqs: [
      { q: 'What is modifier 59?', a: 'A modifier that marks a distinct procedural service, letting a code that NCCI normally bundles with another be paid when the service was truly separate.' },
      { q: 'Should I use modifier 59 or XS?', a: 'Use the X modifier that describes the situation, such as XS for a separate structure, when the payer accepts it. Use 59 only when no more specific modifier applies or the payer requires it.' },
      { q: 'Can modifier 59 be used with E/M codes?', a: 'No. For a separate E/M service on the same day as a procedure, use modifier 25.' },
      { q: 'Why is modifier 59 audited so often?', a: 'Because it bypasses bundling edits. Payers check that the record shows a separate site, session or service.' },
    ],
  },
  {
    slug: 'cpt-99213-vs-99214',
    title: 'CPT 99213 vs 99214: How to Choose the Right E/M Level',
    cardTitle: 'CPT 99213 vs 99214: E/M Level Guide',
    excerpt: 'How medical decision making and total time decide between 99213 and 99214 for established patient visits.',
    category: 'Coding',
    tagClass: 'bg-[#b6c4ff] text-[#264191]',
    date: '2026-12-27',
    dateLabel: 'Dec 27, 2026',
    readTime: '8 min read',
    image: '/services-hero.webp',
    imageAlt: 'Physician documenting an established patient visit',
    description: 'CPT 99213 vs 99214 explained: medical decision making levels, time thresholds, documentation examples and the undercoding that costs practices revenue.',
    links: [
      { to: '/services/medical-coding', label: 'Medical coding services' },
      { to: '/specialties/internal-medicine', label: 'Internal medicine billing' },
      { to: '/specialties/neurology', label: 'Neurology medical billing services' },
      { to: '/learn/modifier-25', label: 'Modifier 25 explained' },
    ],
    sections: [
      {
        heading: 'How established visits are leveled',
        paragraphs: [
          'Office and outpatient E/M visits (99212 to 99215) are leveled by medical decision making (MDM) or by the provider\'s total time on the date of the encounter, whichever supports the higher level. History and exam are documented as medically appropriate but do not set the level.',
          'Under current CPT rules, 99213 requires low MDM or at least 20 minutes of total time. 99214 requires moderate MDM or at least 30 minutes.',
        ],
      },
      {
        heading: 'MDM for 99213 (low)',
        paragraphs: ['Two of the three MDM elements must be met at the low level:'],
        bullets: [
          'Problems: two or more self-limited problems, one stable chronic illness, or one acute uncomplicated illness or injury',
          'Data: limited, such as reviewing or ordering two items, or an assessment requiring an independent historian',
          'Risk: low, such as over-the-counter drugs or minor treatment decisions',
        ],
      },
      {
        heading: 'MDM for 99214 (moderate)',
        paragraphs: ['Two of the three MDM elements must be met at the moderate level:'],
        bullets: [
          'Problems: a chronic illness with exacerbation or progression, two or more stable chronic illnesses, an undiagnosed new problem with uncertain prognosis, or an acute illness with systemic symptoms',
          'Data: moderate, such as three items from review of notes, results and tests ordered, or independent interpretation of a test, or discussion with an external physician',
          'Risk: moderate, such as prescription drug management or social determinants of health that significantly limit diagnosis or treatment',
        ],
      },
      {
        heading: 'Example',
        paragraphs: [
          'A patient with stable hypertension and type 2 diabetes is seen for follow-up, labs are reviewed, and medications are adjusted. Two stable chronic illnesses plus prescription drug management meet moderate MDM, which supports 99214. A visit for one stable chronic illness with refills only and no change is usually 99213.',
        ],
      },
      {
        heading: 'Why practices undercode',
        paragraphs: [
          'Many providers default to 99213 to avoid audits. When the note documents two chronic conditions and prescription management, that is a 99214, and billing 99213 leaves money on every visit. A coding review of a sample of notes shows quickly whether the level distribution matches the documentation.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the difference between 99213 and 99214?', a: '99213 is an established patient visit with low medical decision making or at least 20 minutes of total time. 99214 requires moderate medical decision making or at least 30 minutes.' },
      { q: 'Does prescription drug management make a visit 99214?', a: 'Prescription drug management meets moderate risk. Combined with a moderate problem level or moderate data, it supports 99214.' },
      { q: 'Can I bill 99214 based on time?', a: 'Yes. If the provider spends at least 30 minutes on the date of the encounter on that patient, documented in the note, 99214 can be billed on time.' },
      { q: 'Is billing 99214 an audit risk?', a: 'Not when the note supports it. Risk comes from levels that do not match documentation, in either direction.' },
    ],
  },
  {
    slug: 'claim-denial-codes',
    links: [
      { to: '/services/medical-billing', label: 'Medical billing services' },
      { to: '/services/revenue-cycle-management', label: 'Denial management and RCM' },
      { to: '/services/payment-posting', label: 'Payment posting services' },
      { to: '/learn/timely-filing-limits', label: 'Timely filing limits' },
    ],
    title: 'Claim Denial Codes Explained: CO, PR, OA and the Most Common CARCs',
    cardTitle: 'Claim Denial Codes Explained (CO-16, CO-45, CO-97, CO-197)',
    excerpt: 'What group codes and claim adjustment reason codes mean on an ERA, and how to fix the denials practices see most.',
    category: 'Denials',
    tagClass: 'bg-[#ffdad6] text-[#93000a]',
    date: '2026-12-26',
    dateLabel: 'Dec 26, 2026',
    readTime: '10 min read',
    image: '/coding-banner.webp',
    imageAlt: 'Billing specialist reviewing claim adjustment codes on a remittance',
    description: 'A practical guide to claim denial codes: CO, PR, OA and PI group codes, plus what CO-16, CO-45, CO-50, CO-97, CO-197 and other common CARCs mean and how to fix them.',
    sections: [
      {
        heading: 'How to read a denial code',
        paragraphs: [
          'Every adjustment on an electronic remittance advice (ERA, the 835 file) carries two parts: a group code that says who is responsible for the amount, and a claim adjustment reason code (CARC) that says why the payer did not pay it. Many lines also carry a remittance advice remark code (RARC) with extra detail, such as N290 for a missing rendering provider.',
          'Read them together. CO-45 and PR-45 use the same reason code, but the first is a write-off and the second can be billed to the patient. Fixing a denial starts with the pair, not the number alone.',
        ],
      },
      {
        heading: 'The four group codes',
        bullets: [
          'CO (contractual obligation): the provider must absorb the amount under the contract; it cannot be billed to the patient',
          'PR (patient responsibility): the patient owes it, such as deductible, coinsurance or copay',
          'OA (other adjustment): used when neither CO nor PR applies, often for coordination of benefits',
          'PI (payer initiated): an adjustment the payer made that is not contractual and not the patient\'s responsibility',
        ],
      },
      {
        heading: 'The most common denial codes and how to fix them',
        bullets: [
          'CO-4: the procedure code is inconsistent with the modifier, or a required modifier is missing. Check modifier rules and resubmit a corrected claim.',
          'CO-11: the diagnosis is inconsistent with the procedure. Review the note and link the diagnosis that supports medical necessity.',
          'CO-16: the claim lacks information or has billing errors. Read the RARC to find the missing field, correct it and resubmit.',
          'CO-18: exact duplicate claim. Check claim status before resubmitting; send a corrected claim only if something changed.',
          'CO-22: this care may be covered by another payer. Update coordination of benefits and bill the primary payer first.',
          'CO-27: services after coverage ended. Verify eligibility for the date of service and bill the correct plan or the patient.',
          'CO-29: the timely filing limit has passed. Appeal only with proof of timely submission, such as a clearinghouse acceptance report.',
          'CO-45: charge exceeds the fee schedule or allowed amount. This is a normal contractual write-off, not a true denial.',
          'CO-50: not deemed medically necessary. Appeal with documentation and the payer\'s coverage policy, or check the LCD for Medicare.',
          'CO-97: the service is included in another service already paid (bundling). Check NCCI edits; use a modifier only if the service was truly distinct.',
          'CO-109: not covered by this payer. Send the claim to the correct payer or plan.',
          'CO-197: prior authorization, precertification or notification was missing. Request a retro authorization if the payer allows it, then appeal.',
          'PR-1, PR-2 and PR-3: deductible, coinsurance and copay amounts the patient owes. Bill the patient after posting.',
        ],
      },
      {
        heading: 'Denials vs rejections',
        paragraphs: [
          'A rejection never entered the payer system: the clearinghouse or payer front end refused it for format or data errors, so it can be fixed and resubmitted quickly. A denial was processed and refused, so it needs a corrected claim, a reconsideration or a formal appeal, each with its own deadline.',
        ],
      },
      {
        heading: 'How to stop the same denials from coming back',
        paragraphs: [
          'Track every denial by CARC, payer, provider and service. When one reason repeats, fix the step that causes it: eligibility checks for CO-27 and CO-22, authorization tracking for CO-197, coding review for CO-4, CO-11 and CO-97, and claim scrubbing for CO-16. A weekly denial report by reason code turns one-off rework into a process fix.',
        ],
      },
    ],
    faqs: [
      { q: 'What does CO mean on a denial?', a: 'CO stands for contractual obligation. The adjusted amount is the provider\'s responsibility under the payer contract and cannot be billed to the patient.' },
      { q: 'What is the difference between a CARC and a RARC?', a: 'A claim adjustment reason code (CARC) explains why a claim or line was paid differently than billed. A remittance advice remark code (RARC) adds detail, such as which field was missing.' },
      { q: 'Is CO-45 a denial?', a: 'Usually not. CO-45 means the charge was more than the allowed amount, and the difference is written off under the contract. It is a normal adjustment.' },
      { q: 'How do I fix a CO-16 denial?', a: 'Look at the RARC on the same line to see what was missing or invalid, correct that field in the claim and resubmit it as a corrected claim.' },
    ],
  },
  {
    slug: 'timely-filing-limits',
    links: [
      { to: '/services/medical-billing', label: 'Medical billing services' },
      { to: '/services/credentialing', label: 'Credentialing services' },
      { to: '/learn/claim-denial-codes', label: 'Claim denial codes' },
    ],
    title: 'Timely Filing Limits: Deadlines for Claims, Corrections and Appeals',
    cardTitle: 'Timely Filing Limits for Medicare, Medicaid and Commercial Payers',
    excerpt: 'How timely filing works, the Medicare one-year rule, and how practices avoid CO-29 write-offs.',
    category: 'Claims',
    tagClass: 'bg-[#d4e3ff] text-[#004883]',
    date: '2026-12-26',
    dateLabel: 'Dec 26, 2026',
    readTime: '8 min read',
    image: '/command-center.webp',
    imageAlt: 'Revenue cycle team tracking claim deadlines on dashboards',
    description: 'What timely filing limits are, the Medicare 12-month rule, how Medicaid and commercial deadlines differ, and how to prevent CO-29 denials and lost revenue.',
    sections: [
      {
        heading: 'What a timely filing limit is',
        paragraphs: [
          'A timely filing limit is the deadline a payer sets for receiving a claim, counted from the date of service (or, for some payers, the discharge date or the date of the primary payer\'s payment). A claim that arrives late is denied with CO-29, and in most cases that revenue is lost for good because the patient cannot be billed for it.',
          'Separate deadlines usually apply to corrected claims, reconsiderations and appeals. A practice that tracks only the first submission still loses money on the back end.',
        ],
      },
      {
        heading: 'Medicare',
        paragraphs: [
          'Original Medicare requires claims to be filed within 12 months (one calendar year) of the date of service. There are narrow exceptions, such as retroactive Medicare entitlement or an administrative error by Medicare. Medicare Advantage plans set their own limits in their provider contracts.',
        ],
      },
      {
        heading: 'Medicaid and commercial payers',
        paragraphs: [
          'Medicaid deadlines are set by each state and its managed care plans, and they are often shorter than Medicare\'s. Commercial payers set limits in each provider contract, and many are 90 to 180 days from the date of service. Because these numbers change and differ by contract, the only reliable source is your own payer agreement and provider manual.',
        ],
      },
      {
        heading: 'How practices miss deadlines',
        bullets: [
          'Claims stuck in rejection status at the clearinghouse that nobody works',
          'Secondary claims that wait on a primary payment and are forgotten',
          'Wrong payer on file, so the claim goes to a plan that does not cover the patient',
          'Credentialing delays: visits held until the provider is enrolled',
          'Coding backlogs after staff turnover or a new EHR',
        ],
      },
      {
        heading: 'How to prevent CO-29 denials',
        bullets: [
          'Keep a payer-by-payer table of filing, correction and appeal deadlines from your contracts',
          'Submit clean claims within days of the visit, not weeks',
          'Work clearinghouse rejections every day',
          'Run an A/R report by days since service and flag claims nearing each payer\'s limit',
          'Save clearinghouse acceptance reports as proof of timely submission for appeals',
        ],
      },
    ],
    faqs: [
      { q: 'What is the timely filing limit for Medicare?', a: 'For Original Medicare, claims must be filed within 12 months (one calendar year) of the date of service. Medicare Advantage plans set their own limits.' },
      { q: 'What denial code is used for timely filing?', a: 'CO-29: the time limit for filing has expired. Because it is a contractual adjustment, the amount generally cannot be billed to the patient.' },
      { q: 'Can a timely filing denial be appealed?', a: 'Yes, but usually only with proof that the claim was submitted on time, such as a clearinghouse acceptance report or payer acknowledgment, or a documented exception the payer recognizes.' },
      { q: 'Where do I find a payer\'s timely filing limit?', a: 'In your provider contract and the payer\'s provider manual. Limits differ by payer and plan and can change, so confirm them at least once a year.' },
    ],
  },
];

export function getGuide(slug) {
  return guides.find((g) => g.slug === slug);
}

export function relatedGuides(slug, limit = 3) {
  return guides.filter((g) => g.slug !== slug).slice(0, limit);
}
