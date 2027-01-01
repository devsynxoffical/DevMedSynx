// Learning center: evergreen reference guides (informational search intent).
// Same shape as posts.js so the article template renders both.
// Keep facts general and verifiable; payer-specific numbers change, so point readers to the contract.

export const guides = [
  {
    slug: 'new-patient-e-m-codes',
    title: 'New Patient E/M Codes 99202 to 99205: Rules and Time Thresholds',
    cardTitle: 'New Patient Codes 99202 to 99205 Explained',
    excerpt: 'Who counts as a new patient, how 99202 to 99205 are leveled, and how they compare with 99212 to 99215.',
    category: 'Coding',
    tagClass: 'bg-[#b6c4ff] text-[#264191]',
    date: '2027-01-01',
    dateLabel: 'Jan 1, 2027',
    readTime: '7 min read',
    image: '/services-hero.webp',
    imageAlt: 'Front desk registering a new patient for an office visit',
    description: 'New patient E/M codes 99202, 99203, 99204 and 99205 explained: the three-year rule, MDM levels, time thresholds, 99203 vs 99213, and common new patient billing denials.',
    links: [
      { to: '/learn/cpt-99213-vs-99214', label: 'Established patient codes 99212 to 99215' },
      { to: '/services/medical-coding', label: 'Medical coding services' },
      { to: '/specialties/internal-medicine', label: 'Internal medicine billing' },
      { to: '/learn/modifier-25', label: 'Modifier 25 guide' },
    ],
    sections: [
      {
        heading: 'Who is a new patient',
        paragraphs: [
          'A new patient is one who has not received any professional services from the physician, or from another physician of the exact same specialty and subspecialty in the same group practice, within the past three years. A patient seen by a different specialty in the same group can still be new. A patient seen by a covering physician of the same specialty is established.',
        ],
      },
      {
        heading: 'New patient codes by level',
        bullets: [
          '99202: straightforward medical decision making, or at least 15 minutes of total time',
          '99203: low medical decision making, or at least 30 minutes',
          '99204: moderate medical decision making, or at least 45 minutes',
          '99205: high medical decision making, or at least 60 minutes',
          '99201 was deleted in 2021 and should not be used',
        ],
      },
      {
        heading: 'New vs established: side by side',
        bullets: [
          'Straightforward MDM: 99202 (new, 15 minutes) vs 99212 (established, 10 minutes)',
          'Low MDM: 99203 (new, 30 minutes) vs 99213 (established, 20 minutes)',
          'Moderate MDM: 99204 (new, 45 minutes) vs 99214 (established, 30 minutes)',
          'High MDM: 99205 (new, 60 minutes) vs 99215 (established, 40 minutes)',
        ],
      },
      {
        heading: 'Time, prolonged services and documentation',
        paragraphs: [
          'Total time includes everything the provider does for that patient on the date of the encounter, such as reviewing records, the visit, ordering tests and documenting, but not separately billed services or staff time. Time beyond the 99205 threshold can be reported with a prolonged service code: CPT uses 99417, while Medicare uses G2212 with its own time thresholds.',
        ],
      },
      {
        heading: 'Common new patient denials',
        bullets: [
          'New patient code billed for a patient seen by the same specialty in the group within three years',
          'Provider credentialed under a different taxonomy than the group, making the specialty test unclear',
          'Consultation codes billed to payers that no longer accept them, such as Medicare',
          'Level not supported by MDM or documented total time',
        ],
      },
    ],
    faqs: [
      { q: 'What is the three-year rule for new patients?', a: 'A patient is new if they have not received professional services from the physician or another physician of the same specialty and subspecialty in the same group within the past three years.' },
      { q: 'What is the difference between 99203 and 99213?', a: 'Both require low medical decision making. 99203 is for a new patient with a 30-minute time threshold, and 99213 for an established patient with a 20-minute threshold.' },
      { q: 'How many minutes is 99204?', a: '99204 can be billed on time when total provider time on the date of the encounter is at least 45 minutes, or on moderate medical decision making.' },
      { q: 'Is 99201 still a valid code?', a: 'No. CPT 99201 was deleted on January 1, 2021. New patient visits start at 99202.' },
    ],
  },
  {
    slug: 'medical-billing-modifiers',
    title: 'Medical Billing Modifiers List: CPT and HCPCS Modifiers Explained',
    cardTitle: 'Medical Billing Modifiers List (CPT and HCPCS)',
    excerpt: 'The modifiers practices use most, from 24, 25 and 59 to GA, KX, RR and the X modifiers, with what each one means.',
    category: 'Modifiers',
    tagClass: 'bg-[#d4e3ff] text-[#004883]',
    date: '2026-12-31',
    dateLabel: 'Dec 31, 2026',
    readTime: '9 min read',
    image: '/coding-banner.webp',
    imageAlt: 'Coder applying modifiers to claim lines',
    description: 'Medical billing modifiers list: CPT modifiers 24, 25, 26, 50, 51, 57, 58, 59, 76 to 80, and HCPCS modifiers GA, GY, GZ, KX, JW, JZ, RR, NU, FX, 95 and XE to XU explained.',
    links: [
      { to: '/services/medical-coding', label: 'Medical coding services' },
      { to: '/learn/modifier-25', label: 'Modifier 25 guide' },
      { to: '/learn/modifier-59', label: 'Modifier 59 and X modifiers' },
      { to: '/learn/claim-denial-codes', label: 'Denial codes list' },
    ],
    sections: [
      {
        heading: 'What a modifier does',
        paragraphs: [
          'A modifier is a two-character code added to a CPT or HCPCS code to tell the payer something changed about the service without changing its definition: it was done on both sides, by an assistant, during a global period, or with a separate visit. Level I modifiers are two digits from CPT. Level II modifiers are letters or letter and number from HCPCS. The wrong modifier, or a missing one, is one of the most common reasons for denials such as CO-4 and CO-97.',
        ],
      },
      {
        heading: 'Common CPT (Level I) modifiers',
        bullets: [
          '24: unrelated E/M service by the same physician during a postoperative period',
          '25: significant, separately identifiable E/M service on the same day as a procedure',
          '26: professional component only',
          '50: bilateral procedure',
          '51: multiple procedures in the same session',
          '52: reduced services',
          '53: discontinued procedure',
          '57: decision for surgery (E/M visit before a major procedure)',
          '58: staged or related procedure by the same physician during the postoperative period',
          '59: distinct procedural service',
          '76: repeat procedure by the same physician',
          '77: repeat procedure by another physician',
          '78: unplanned return to the operating room for a related procedure during the postoperative period',
          '79: unrelated procedure by the same physician during the postoperative period',
          '80 and 82: assistant surgeon',
        ],
      },
      {
        heading: 'Common HCPCS (Level II) modifiers',
        bullets: [
          'TC: technical component only',
          'LT and RT: left and right side',
          'GA: waiver of liability (ABN) on file',
          'GY: item or service statutorily excluded or not a Medicare benefit',
          'GZ: item or service expected to be denied as not reasonable and necessary, no ABN on file',
          'KX: requirements in the medical policy have been met',
          'JW: drug amount discarded and not administered',
          'JZ: zero drug amount discarded',
          'QW: CLIA waived test',
          'AS: non-physician assistant at surgery',
          '95: synchronous telehealth via audio and video; 93: audio-only telehealth',
          'XE, XS, XP, XU: distinct service by separate encounter, structure, practitioner or unusual non-overlapping service',
        ],
      },
      {
        heading: 'DME and imaging modifiers',
        bullets: [
          'RR: rental of durable medical equipment',
          'NU: new equipment purchase',
          'UE: used equipment purchase',
          'FX: X-ray taken using film, which reduces payment for the technical component',
          'FY: X-ray taken using computed radiography, which also reduces payment',
        ],
      },
      {
        heading: 'Payer and state defined modifiers',
        paragraphs: [
          'Some modifiers have no national meaning. U1 to UD (for example U9) are defined by each state Medicaid program, often for level of care or program type, so their meaning differs by state. Payers may also publish local modifiers. Always check the state Medicaid provider manual or the payer policy before using them.',
        ],
      },
      {
        heading: 'Modifier order and placement',
        paragraphs: [
          'When more than one modifier applies, list pricing modifiers (such as 26, TC, 50 or 80) first, then informational modifiers (such as LT, RT or 59). A claim line accepts up to four modifiers. Place modifier 25 only on the E/M code, never on the procedure.',
        ],
      },
    ],
    faqs: [
      { q: 'What is modifier RR?', a: 'RR is the HCPCS modifier for rental of durable medical equipment. NU is used for a new purchase and UE for a used purchase.' },
      { q: 'What is the U9 modifier?', a: 'U9 is one of the U1 to UD modifiers that each state Medicaid program defines for its own purposes, so its meaning depends on the state. Check your state Medicaid billing manual.' },
      { q: 'What is the difference between modifier GA and GZ?', a: 'GA means a valid advance beneficiary notice (ABN) is on file, so the patient can be billed if Medicare denies. GZ means the service is expected to be denied and no ABN was obtained.' },
      { q: 'What is modifier FX?', a: 'FX indicates an X-ray taken using film. Medicare reduces payment for the technical component of imaging billed with FX.' },
      { q: 'How many modifiers can be on one claim line?', a: 'Up to four. Pricing modifiers go first, followed by informational modifiers.' },
    ],
  },
  {
    slug: 'co-16-denial-code',
    title: 'CO-16 Denial Code: Meaning, Common RARCs and How to Fix It',
    cardTitle: 'CO-16 Denial Code: Meaning and How to Fix It',
    excerpt: 'CO-16 means the claim lacks information or has a billing error. The remark code tells you exactly what to fix.',
    category: 'Denials',
    tagClass: 'bg-[#ffdad6] text-[#93000a]',
    date: '2026-12-31',
    dateLabel: 'Dec 31, 2026',
    readTime: '6 min read',
    image: '/coding-banner.webp',
    imageAlt: 'Biller correcting a claim denied with CO-16',
    description: 'CO-16 denial code explained: what "claim lacks information or has billing errors" means, the RARCs that come with it (M51, M76, MA04, MA130, N290), and how to correct and resubmit.',
    links: [
      { to: '/learn/claim-denial-codes', label: 'Full denial codes list' },
      { to: '/services/medical-billing', label: 'Medical billing services' },
      { to: '/services/revenue-cycle-management', label: 'Denial management and RCM' },
      { to: '/learn/timely-filing-limits', label: 'Timely filing limits' },
    ],
    sections: [
      {
        heading: 'What CO-16 means',
        paragraphs: [
          'CARC 16 reads: claim or service lacks information or has submission or billing errors. With group code CO, the amount is the provider\'s responsibility until the claim is fixed. CO-16 is almost always paired with at least one remittance advice remark code (RARC) that names the missing or invalid field. The fix is in that remark code.',
        ],
      },
      {
        heading: 'RARCs that come with CO-16 most often',
        bullets: [
          'M51: missing, incomplete or invalid procedure code',
          'M76: missing, incomplete or invalid diagnosis or condition',
          'MA04: secondary payment cannot be considered without the identity of or payment information from the primary payer',
          'MA130: the claim contains incomplete or invalid information and no appeal rights are afforded because it is unprocessable',
          'N286: missing, incomplete or invalid referring provider primary identifier',
          'N290: missing, incomplete or invalid rendering provider primary identifier',
        ],
      },
      {
        heading: 'How to fix a CO-16 denial',
        bullets: [
          'Read every RARC on the line and the claim level',
          'Correct the field in the practice management system, not only on the claim form',
          'For MA130 (unprocessable), submit a new claim rather than an appeal, because no appeal rights apply',
          'For other cases, send a corrected claim (frequency code 7) with the original claim number if the payer requires it',
          'Check the timely filing window before resubmitting',
        ],
      },
      {
        heading: 'How to prevent CO-16',
        paragraphs: [
          'Most CO-16 denials come from registration and setup errors: wrong subscriber ID, missing referring or rendering NPI, missing primary payer information on secondary claims, or outdated codes. Claim scrubbing before submission and an eligibility check at every visit stop most of them. Track CO-16 by RARC each week to find the field that keeps failing.',
        ],
      },
    ],
    faqs: [
      { q: 'What does CO-16 mean on a denial?', a: 'CO-16 means the claim or service lacks information or has submission or billing errors. The RARC on the same line identifies the missing or invalid information.' },
      { q: 'Can you appeal a CO-16 denial?', a: 'Usually you correct and resubmit instead of appealing. When the remark code is MA130, the claim is unprocessable and must be resubmitted as a new claim.' },
      { q: 'What is the difference between CO-16 and PR-16?', a: 'Both use reason code 16. CO assigns the amount to the provider under the contract, while PR indicates the patient may be responsible, often when patient information is the issue.' },
      { q: 'How do I prevent CO-16 denials?', a: 'Verify eligibility and demographics at every visit, keep provider NPIs and taxonomy current, and scrub claims for missing fields before submission.' },
    ],
  },
  {
    slug: 'place-of-service-codes',
    title: 'Place of Service Codes: POS 02, 10, 11, 22 and More Explained',
    cardTitle: 'Place of Service Codes List (POS 02, 10, 11, 22)',
    excerpt: 'The POS codes practices use most, facility vs non-facility payment, and how to code telehealth correctly.',
    category: 'Claims',
    tagClass: 'bg-[#d4e3ff] text-[#004883]',
    date: '2026-12-30',
    dateLabel: 'Dec 30, 2026',
    readTime: '7 min read',
    image: '/command-center.webp',
    imageAlt: 'Billing specialist checking place of service on a claim',
    description: 'Place of service codes list for medical billing: POS 02 and 10 for telehealth, 11 office, 19 and 22 outpatient hospital, 21 inpatient, 24 ASC, plus facility vs non-facility rates.',
    links: [
      { to: '/services/medical-billing', label: 'Medical billing services' },
      { to: '/specialties/mental-health-counseling', label: 'Mental health and telehealth billing' },
      { to: '/learn/cpt-90837', label: 'CPT 90837 billing guide' },
      { to: '/learn/claim-denial-codes', label: 'Claim denial codes' },
    ],
    sections: [
      {
        heading: 'What a place of service code is',
        paragraphs: [
          'A place of service (POS) code is the two-digit code in item 24B of the CMS-1500 claim, or its electronic equivalent, that tells the payer where the service was provided. It drives payment: many services are paid at a lower facility rate when performed in a hospital or other facility, because the facility bills separately for its costs.',
        ],
      },
      {
        heading: 'Place of service codes used most often',
        bullets: [
          'POS 02: telehealth provided other than in the patient\'s home',
          'POS 10: telehealth provided in the patient\'s home',
          'POS 11: office',
          'POS 12: home (in-person home visit)',
          'POS 19: off-campus outpatient hospital',
          'POS 20: urgent care facility',
          'POS 21: inpatient hospital',
          'POS 22: on-campus outpatient hospital',
          'POS 23: emergency room, hospital',
          'POS 24: ambulatory surgical center',
          'POS 31: skilled nursing facility',
          'POS 32: nursing facility',
          'POS 49: independent clinic',
          'POS 81: independent laboratory',
        ],
      },
      {
        heading: 'Facility vs non-facility payment',
        paragraphs: [
          'The Medicare physician fee schedule has two rates for many codes. The non-facility rate applies in settings such as the office (POS 11), where the practice pays for staff, space and supplies. The facility rate applies in hospitals, ASCs and skilled nursing facilities (for example POS 19, 21, 22, 23, 24 and 31) and is lower. Reporting POS 11 for a service done in a hospital outpatient department overstates payment and is a common audit finding.',
        ],
      },
      {
        heading: 'Telehealth: POS 02 vs POS 10',
        paragraphs: [
          'Use POS 10 when the patient is at home and POS 02 when the patient is somewhere else, such as a clinic. Medicare also expects modifier 95 on many telehealth claims, and audio-only services may need modifier 93. Commercial and Medicaid plans set their own rules, so check each payer before billing virtual visits.',
        ],
      },
      {
        heading: 'Common POS errors',
        bullets: [
          'Office POS 11 used for services performed in a hospital outpatient department',
          'Telehealth billed with POS 11 when the payer requires 02 or 10',
          'POS on the claim not matching the location on the facility claim',
          'Home visits billed as office visits',
        ],
      },
    ],
    faqs: [
      { q: 'What is place of service code 11?', a: 'POS 11 is the office: a location where the provider routinely provides health services and the practice bears the costs. It is usually paid at the non-facility rate.' },
      { q: 'What is the difference between POS 02 and POS 10?', a: 'Both are telehealth. POS 10 is used when the patient is in their home, and POS 02 when the patient is in another location such as a clinic.' },
      { q: 'What is the difference between POS 19 and POS 22?', a: 'POS 22 is an on-campus outpatient hospital department and POS 19 an off-campus outpatient hospital department. Both are paid at the facility rate for the professional service.' },
      { q: 'Where does the place of service code go on a claim?', a: 'In item 24B of the CMS-1500 form for each service line, or the matching field of the electronic 837P claim.' },
    ],
  },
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
        heading: 'Modifier 25 examples',
        bullets: [
          'Scheduled knee joint injection (20610), and the patient also reports uncontrolled blood pressure that is evaluated and the medication changed: bill the E/M with modifier 25 plus 20610.',
          'Annual preventive visit (99396) where worsening asthma is evaluated and treatment adjusted: bill the problem E/M (for example 99213-25) with the preventive code.',
          'Planned wart destruction (17110), plus evaluation of an unrelated rash with a new prescription: E/M with modifier 25 plus 17110.',
          'Laceration repair in urgent care with a separate head injury evaluation and neurological exam: E/M with modifier 25 plus the repair code.',
          'Not modifier 25: a patient arrives for a planned skin tag removal and only a brief pre-procedure check is done. Bill the procedure alone.',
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
      { q: 'What is an example of modifier 25?', a: 'A patient comes for a scheduled joint injection and the provider also evaluates and changes treatment for uncontrolled hypertension. The E/M visit is billed with modifier 25 along with the injection code.' },
      { q: 'Can modifier 25 be used on a procedure code?', a: 'No. Modifier 25 is only valid on E/M codes.' },
    ],
  },
  {
    slug: 'modifier-59',
    title: 'Modifier 59 and X Modifiers (XE, XS, XP, XU): A Practical Guide',
    cardTitle: 'XE, XS, XP, XU Modifiers vs 59: Definitions',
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
        heading: 'X modifier definitions with examples',
        bullets: [
          'XE modifier meaning: a service that is distinct because it occurred during a separate encounter. Example: a procedure in the morning and a second, separate visit for a different problem later the same day.',
          'XS modifier definition: a service that is distinct because it was performed on a separate organ or structure. Example: lesions removed from two different anatomic sites that an NCCI edit would otherwise bundle.',
          'XP modifier: a service that is distinct because it was performed by a different practitioner. Rarely needed when each practitioner bills under their own NPI.',
          'XU modifier definition: a service that is distinct because it does not overlap the usual components of the main service. Use it only when XE, XS and XP do not describe the situation.',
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
    cardTitle: 'CPT 99212 vs 99213 vs 99214: E/M Level Guide',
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
      { to: '/learn/new-patient-e-m-codes', label: 'New patient codes 99202 to 99205' },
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
        heading: '99214 requirements at a glance',
        bullets: [
          'Established patient, office or outpatient evaluation and management (E/M) visit',
          'Moderate medical decision making, meeting two of three elements: problems, data, risk',
          'Or at least 30 minutes of total provider time on the date of the encounter',
          'History and exam documented as medically appropriate',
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
        heading: '99212 vs 99213 vs 99214 vs 99215',
        bullets: [
          '99212: established patient, straightforward MDM or at least 10 minutes',
          '99213: established patient, low MDM or at least 20 minutes',
          '99214: established patient, moderate MDM or at least 30 minutes',
          '99215: established patient, high MDM or at least 40 minutes',
        ],
      },
      {
        heading: '99213 vs 99203: new or established patient',
        paragraphs: [
          'New patient codes (99202 to 99205) apply when the patient has not received professional services from the physician or another physician of the same specialty in the same group within the past three years. 99203 is a new patient visit with low MDM or at least 30 minutes; 99213 is the established patient equivalent with low MDM or at least 20 minutes. Billing 99213 for a true new patient leaves money on the table, and billing 99203 for an established patient leads to denials.',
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
      { q: 'What are the requirements for 99214?', a: 'CPT 99214 is an established patient E/M visit with moderate medical decision making, or at least 30 minutes of total provider time on the date of the encounter.' },
      { q: 'Does prescription drug management make a visit 99214?', a: 'Prescription drug management meets moderate risk. Combined with a moderate problem level or moderate data, it supports 99214.' },
      { q: 'What is the difference between 99212, 99213 and 99214?', a: 'They are established patient visits at increasing levels: 99212 needs straightforward MDM or 10 minutes, 99213 low MDM or 20 minutes, and 99214 moderate MDM or 30 minutes.' },
      { q: 'What is the difference between 99213 and 99203?', a: '99203 is a new patient visit with low MDM or at least 30 minutes. 99213 is an established patient visit with low MDM or at least 20 minutes.' },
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
    cardTitle: 'Denial Codes List: CO-16, CO-97, CO-197, CO-226',
    excerpt: 'What group codes and claim adjustment reason codes mean on an ERA, and how to fix the denials practices see most.',
    category: 'Denials',
    tagClass: 'bg-[#ffdad6] text-[#93000a]',
    date: '2026-12-26',
    dateLabel: 'Dec 26, 2026',
    readTime: '10 min read',
    image: '/coding-banner.webp',
    imageAlt: 'Billing specialist reviewing claim adjustment codes on a remittance',
    description: 'Claim denial codes list with fixes: CO, PR, OA and PI group codes, plus CO-16, CO-45, CO-50, CO-97, CO-151, CO-197, CO-226, CO-236 and other common CARCs.',
    sections: [
      {
        heading: 'How to read a denial code',
        paragraphs: [
          'Every adjustment on an electronic remittance advice (ERA, the 835 file) carries two parts: a group code that says who is responsible for the amount, and a claim adjustment reason code (CARC) that says why the payer did not pay it. Many lines also carry a remittance advice remark code (RARC) with extra detail, such as N290 for a missing rendering provider.',
          'Read them together. CO-45 and PR-45 use the same reason code, but the first is a write-off and the second can be billed to the patient. Fixing a denial starts with the pair, not the number alone.',
        ],
      },
      {
        heading: 'What CAS codes are',
        paragraphs: [
          'On an 835 ERA, every adjustment is sent in a CAS (claim adjustment segment). Each CAS line carries a group code (CO, PR, OA or PI), a CARC reason code and the adjusted amount, for example CAS*CO*45*120.00. Reading CAS codes line by line is how payment posting separates contractual write-offs such as CARC 45 from true denials.',
          'A 277CA is different: it is the clearinghouse or payer acknowledgment that accepts or rejects a claim before it is processed. 277CA rejections are fixed and resubmitted; they never reach an ERA.',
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
        heading: 'More denial codes practices see often',
        bullets: [
          'CO-55: the procedure, treatment or drug is deemed experimental or investigational by the payer. Appeal with peer-reviewed evidence and the payer policy, or get a signed patient agreement before the service.',
          'CO-96: non-covered charge. Check the plan benefits and whether a signed waiver or ABN allows billing the patient.',
          'CO-151: the payer deems the information submitted does not support this many services or this frequency. Send documentation of medical necessity for the units or visits.',
          'CO-167: the diagnosis is not covered. Review the coverage policy and code the condition that was actually treated to the highest specificity.',
          'CO-170: payment denied when performed or billed by this type of provider. Check provider type and taxonomy rules in the contract.',
          'CO-226: information requested from the billing or rendering provider was not provided, was late, or was incomplete. Send the requested records or forms and ask the payer to reprocess.',
          'CO-234: this procedure is not paid separately. Often an add-on or bundled service; confirm the primary code was billed correctly.',
          'CO-236: the procedure or procedure and modifier combination is not compatible with another procedure on the same day under NCCI. Review the edit and add a modifier only when the service was distinct.',
          'CO-252: an attachment or other documentation is required. Submit the attachment through the payer portal or clearinghouse with the claim number.',
        ],
      },
      {
        heading: 'Denial code reference: A to Z of other frequent CARCs',
        bullets: [
          'A1: claim or service denied. A generic code; the RARC on the same line gives the real reason.',
          'B20: the procedure or service was partially or fully furnished by another provider. Check for duplicate billing between providers or facilities.',
          'CO-15: the authorization number is missing, invalid or does not apply to the billed services or provider. Add the correct authorization number and resubmit.',
          'CO-19: work-related injury or illness, the liability of the workers compensation carrier. Bill the workers compensation payer.',
          'CO-94: processed in excess of charges. Informational; review the payment and charge amounts.',
          'CO-146: the diagnosis was invalid for the dates of service reported. Use a diagnosis code valid on the date of service, often after annual ICD-10 updates.',
          'CO-193: original payment decision is being maintained after review. Consider the next appeal level if documentation supports it.',
          'CO-199: revenue code and procedure code do not match. Correct the revenue code or HCPCS pairing on the facility claim.',
          'CO-222: exceeds the contracted maximum number of hours, days or units by this provider for the period. Check the contract or authorization limits.',
          'CO-227 and PR-227: information requested from the patient, insured or responsible party was not provided or was incomplete, such as a coordination of benefits questionnaire. Ask the patient to respond to the payer, then request reprocessing.',
          'CO-250: the attachment or documentation received is inconsistent with the expected content. Send the correct document.',
          'CO-251: the attachment or documentation received did not contain the content required to process the claim. Resubmit with complete records.',
          'CO-253: sequestration, a reduction in federal payment. A 2 percent Medicare reduction that is a normal adjustment, not a denial; it cannot be billed to the patient.',
          'PR-16: the claim lacks information or has billing errors, with the issue tied to patient information. Correct the patient data and resubmit.',
          'N95 (RARC): this provider type or provider specialty may not bill this service. Check enrollment, taxonomy and payer billing rules.',
          'N19 (RARC): procedure code incidental to primary procedure. The service is considered part of the main procedure and is not paid separately.',
          'CO-58: treatment was deemed by the payer to have been rendered in an inappropriate or invalid place of service. Check the POS code on the claim.',
          'CO-216: based on the findings of a review organization. Review the findings and appeal with documentation if you disagree.',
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
      { q: 'What is denial code CO-253?', a: 'CO-253 is sequestration, the mandated 2 percent reduction in Medicare payments. It is a normal contractual adjustment, not a denial, and cannot be billed to the patient.' },
      { q: 'What does denial code CO-15 mean?', a: 'CO-15 means the authorization number is missing, invalid or does not apply to the billed service or provider. Add the correct authorization and resubmit the claim.' },
      { q: 'What does denial code CO-55 mean?', a: 'CO-55 means the payer considers the procedure, treatment or drug experimental or investigational, so it is not covered. Appeal with clinical evidence and the coverage policy, or confirm coverage before the service.' },
      { q: 'What does denial code CO-226 mean?', a: 'CO-226 means the payer requested information from the billing or rendering provider, such as medical records or a form, and it was not received in time or was incomplete. Send the complete information and request reprocessing.' },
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
    cardTitle: 'Timely Filing Limits: Medicare, Medicaid (TFL)',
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
        heading: 'Medicaid timely filing (TFL) for corrected claims',
        paragraphs: [
          'Federal rules require state Medicaid programs to set a timely filing limit (TFL) of no more than 12 months from the date of service for initial claims, and many states and Medicaid managed care plans set shorter windows. Corrected claims, voids and resubmissions usually have their own deadline, often counted from the date of the original remittance or denial rather than the date of service.',
          'Submit a corrected claim with frequency code 7 (replacement) and the original claim number, or code 8 to void, as the state requires. Check the state Medicaid provider manual and each managed care contract, because the rules differ by state and by plan.',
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
      { q: 'What is the deadline for filing a Medicare claim?', a: 'Original Medicare claims must be filed no later than 12 months, or one full calendar year, after the date the service was provided.' },
      { q: 'How do I find the timely filing limit for a commercial payer such as EmblemHealth?', a: 'Check the provider manual and your participation agreement for that payer and plan type. Limits differ between commercial, Medicare Advantage and Medicaid plans from the same company.' },
      { q: 'What is the timely filing limit for Medicare?', a: 'For Original Medicare, claims must be filed within 12 months (one calendar year) of the date of service. Medicare Advantage plans set their own limits.' },
      { q: 'What denial code is used for timely filing?', a: 'CO-29: the time limit for filing has expired. Because it is a contractual adjustment, the amount generally cannot be billed to the patient.' },
      { q: 'Can a timely filing denial be appealed?', a: 'Yes, but usually only with proof that the claim was submitted on time, such as a clearinghouse acceptance report or payer acknowledgment, or a documented exception the payer recognizes.' },
      { q: 'What is the Medicaid timely filing limit for corrected claims?', a: 'It depends on the state and managed care plan. Corrected claims often have a separate window counted from the original remittance date. The state Medicaid provider manual lists the exact deadline.' },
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
