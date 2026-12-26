// Learning center: evergreen reference guides (informational search intent).
// Same shape as posts.js so the article template renders both.
// Keep facts general and verifiable; payer-specific numbers change, so point readers to the contract.

export const guides = [
  {
    slug: 'claim-denial-codes',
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
