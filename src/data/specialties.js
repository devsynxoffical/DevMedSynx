export const specialties = [
  {
    name: 'Internal Medicine',
    short: 'Internal Med',
    slug: 'internal-medicine',
    category: 'Primary Care',
    seoTitle: 'Internal Medicine Billing and Coding | DevMedSynx',
    seoDescription:
      'Internal medicine billing for E/M, chronic care, and multi-problem visits. CPT, ICD-10, and modifier review matched to adult primary care notes.',
    h1: 'Internal Medicine billing that keeps multi-problem visits clean',
    lede: 'Internal medicine charts stack problems in one visit. We code E/M, chronic care, and preventive work from the note so payers see medical necessity, not a default 99214.',
    intro: [
      'Internal medicine billing lives in evaluation and management, chronic care management, and preventive visits that share a calendar day. When those services are billed from a habit list, payers downcode the E/M or deny the add-on. The note has to support the level, the time, and the diagnoses that were actually addressed.',
      'DevMedSynx codes adult primary care against MDM or time, pairs diagnoses to each problem, and checks NCCI before the claim is built. Annual wellness, CCM, and problem-oriented visits stay on separate lines when the documentation allows it.',
    ],
    focuses: [
      { t: 'E/M accuracy', d: 'MDM or time, not a favorite code, with problems counted from the note.' },
      { t: 'Chronic care', d: 'CCM and PCM only when minutes and consent are in the chart.' },
      { t: 'Same-day pairing', d: 'Preventive plus problem-oriented visits with modifier 25 when supported.' },
    ],
    codes: [
      { t: '99213-99215', d: 'Office E/M matched to MDM or documented time.' },
      { t: 'G0438 / G0439', d: 'Medicare annual wellness with the required elements.' },
      { t: '99490 / 99439', d: 'Chronic care management when minutes are recorded.' },
    ],
    denials: [
      { t: 'Downcoded E/M', d: 'Level not supported by problems, data, or risk in the note.' },
      { t: 'AWV plus E/M', d: 'Modifier 25 missing when a significant problem was treated the same day.' },
      { t: 'CCM without minutes', d: 'Care management billed without a time log or patient consent.' },
    ],
    faqs: [
      {
        q: 'Do you bill internal medicine E/M by MDM or by time?',
        a: 'Whichever the note supports. If time is used, we need the total time and that it was spent on the date of the encounter. If MDM is used, we count problems, data, and risk from the documentation.',
      },
      {
        q: 'Can you bill an annual wellness visit and an office visit the same day?',
        a: 'Yes, when a significant, separately identifiable problem is documented. We apply modifier 25 only when the note supports both services.',
      },
      {
        q: 'Is internal medicine billing HIPAA compliant?',
        a: 'Yes. Access is limited to the billing and coding work. Connections are encrypted. We do not put PHI in marketing analytics.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'credentialing'],
  },
  {
    name: 'Pediatrics',
    short: 'Pediatrics',
    slug: 'pediatrics',
    category: 'Primary Care',
    seoTitle: 'Pediatric Billing Services & Coding | DevMedSynx',
    seoDescription:
      'Pediatric billing for well-child visits, vaccine administration, and sick visits. Coding matched to AAP documentation and payer vaccine rules.',
    h1: 'Pediatric billing for well visits, vaccines, and sick care',
    lede: 'Pediatrics mixes preventive visits, vaccine administration, and same-day sick care. We code well-child, immunizations, and problem visits from the note so administration fees and products stay on the right lines.',
    intro: [
      'Pediatric billing fails when a well visit and a sick visit share a day without a clear problem note, or when vaccine product and administration are collapsed into one line. Payers also reject outdated CVX or NDC pairs. The chart has to show what was preventive and what was problem-oriented.',
      'We code preventive visits, vaccine products, administration, and sick E/M against pediatric payer rules. Lead screens, developmental screens, and after-hours care are added only when documented.',
    ],
    focuses: [
      { t: 'Well-child visits', d: 'Age-based preventive codes with required screenings on the note.' },
      { t: 'Vaccine lines', d: 'Product and administration split, with NDC and units checked.' },
      { t: 'Same-day sick care', d: 'Problem E/M with modifier 25 only when the sick work is documented.' },
    ],
    codes: [
      { t: '99381-99395', d: 'Preventive visits by age and new versus established.' },
      { t: '90460 / 90471', d: 'Vaccine administration by counseling or injection count.' },
      { t: '96110 / 96127', d: 'Developmental and brief emotional screens when scored.' },
    ],
    denials: [
      { t: 'Vaccine admin missing', d: 'Product billed without the matching administration code.' },
      { t: 'Well plus sick', d: 'Sick E/M denied when the problem is not separately documented.' },
      { t: 'Age mismatch', d: 'Preventive code does not match the patient age on the date of service.' },
    ],
    faqs: [
      {
        q: 'How do you bill a well-child visit and a sick visit on the same day?',
        a: 'The preventive visit is billed as usual. A sick E/M is added with modifier 25 only when the note documents a significant problem beyond the well visit.',
      },
      {
        q: 'Do you handle pediatric vaccine billing and administration?',
        a: 'Yes. Product and administration are separate lines. We check NDC, units, and counseling versus injection administration rules for the payer.',
      },
      {
        q: 'Is pediatric billing HIPAA compliant?',
        a: 'Yes. Charts for minors are handled with the same limited access and encrypted connections as adult specialties.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'virtual-receptionist'],
  },
  {
    name: 'Nurse Practitioner',
    short: 'NP',
    slug: 'nurse-practitioner',
    category: 'Primary Care',
    seoTitle: 'Nurse Practitioner Billing and Credentialing | DevMedSynx',
    seoDescription:
      'Nurse practitioner billing for incident-to, split/shared, and direct billing. NPI enrollment and modifier review so NP claims are not held.',
    h1: 'Nurse practitioner billing that matches how the visit was staffed',
    lede: 'NP claims fail when incident-to, split/shared, or direct billing is guessed after the fact. We code from who saw the patient, then keep the NPI enrolled so the claim can file.',
    intro: [
      'Nurse practitioner billing is a staffing rule as much as a coding rule. Incident-to needs a physician on site and an established plan. Split/shared has its own time and substantive-portion tests. Direct billing needs the NP enrolled with that payer. Mixing those three after the visit is how claims get recouped.',
      'We set the billing path from the schedule and the note, apply the right rendering NPI, and hold claims when credentialing is not live. Supervision and state scope stay on the file, not in a hallway conversation.',
    ],
    focuses: [
      { t: 'Incident-to rules', d: 'Used only when the physician is on site and the plan is established.' },
      { t: 'Split/shared', d: 'Substantive portion documented before the claim uses the physician NPI.' },
      { t: 'Direct NP billing', d: 'NP NPI on the claim when the visit was independent.' },
    ],
    codes: [
      { t: 'Rendering NPI', d: 'NP or physician based on who performed the substantive work.' },
      { t: 'Modifier SA', d: 'Applied where the payer still requires it for NP services.' },
      { t: 'Enrollment gate', d: 'No claims out on an NP NPI that is not paneled.' },
    ],
    denials: [
      { t: 'Incident-to recoup', d: 'Physician was not on site or the problem was new.' },
      { t: 'Unenrolled NPI', d: 'NP billed under their number before the payer effective date.' },
      { t: 'Wrong rendering', d: 'Claim used the physician NPI for an independent NP visit.' },
    ],
    faqs: [
      {
        q: 'When can a nurse practitioner bill incident-to?',
        a: 'When the patient is established, the plan is already set by the physician, and a supervising physician is in the office suite. New problems and new patients do not qualify.',
      },
      {
        q: 'Do you credential nurse practitioners with commercial payers?',
        a: 'Yes. CAQH, licenses, and payer enrollment are tracked to the effective date so billing does not file early.',
      },
      {
        q: 'Is NP billing HIPAA compliant?',
        a: 'Yes. Access is limited to coding, billing, and credentialing work on the account.',
      },
    ],
    relatedServices: ['credentialing', 'medical-billing', 'medical-coding'],
  },
  {
    name: 'General Surgery',
    short: 'General Surgery',
    slug: 'general-surgery',
    category: 'Surgical',
    seoTitle: 'General Surgery Billing and Coding | DevMedSynx',
    seoDescription:
      'General surgery billing for global periods, assistants, and modifiers. CPT and ICD-10 review for hernia, gallbladder, and soft-tissue cases.',
    h1: 'General surgery billing that respects the global period',
    lede: 'Surgical claims die on global days, assistant documentation, and unlisted procedures. We code the operation, the modifiers, and the post-op visits from the op note and the office note.',
    intro: [
      'General surgery billing is built around the global surgical package. Office visits inside 90 days are not extra E/M unless they are unrelated. Assistants need a named role in the op note. Unlisted codes need a comparison and an operative report attached on the first submit.',
      'We read the op note for approach, laterality, and additional procedures, apply 51, 59, or X{EPSU} only when NCCI allows it, and keep post-op visits tied to the case unless the problem is new.',
    ],
    focuses: [
      { t: 'Global package', d: 'Pre-op, intra-op, and related post-op stay on the surgical code.' },
      { t: 'Assistant surgeons', d: 'AS, 80, or 82 only when the note names the assistant work.' },
      { t: 'Add-on procedures', d: 'NCCI checked before a second procedure is added to the claim.' },
    ],
    codes: [
      { t: '47562 / 49505', d: 'Common laparoscopic and hernia codes matched to approach.' },
      { t: 'Modifier 24 / 79', d: 'Unrelated E/M or procedure inside the global window.' },
      { t: 'Modifier 22', d: 'Increased complexity only with a detailed op note.' },
    ],
    denials: [
      { t: 'Post-op E/M', d: 'Office visit billed inside the global without an unrelated diagnosis.' },
      { t: 'Assistant denied', d: 'No documentation of why an assistant was medically necessary.' },
      { t: 'Unbundled lines', d: 'Two codes that NCCI considers inclusive of one procedure.' },
    ],
    faqs: [
      {
        q: 'How do you handle office visits during a surgical global period?',
        a: 'Related post-op care is included. We bill a separate E/M with modifier 24 only when the note documents an unrelated problem.',
      },
      {
        q: 'Do you code from the operative note or from a superbill?',
        a: 'From the op note. Approach, laterality, implants, and assistant work come from the report, not from a pre-printed list.',
      },
      {
        q: 'Is general surgery billing HIPAA compliant?',
        a: 'Yes. Operative reports stay in the billing workspace. We do not move PHI into marketing tools.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'credentialing'],
  },
  {
    name: 'Orthopedic Surgery',
    short: 'Ortho Surgery',
    slug: 'orthopedic-surgery',
    category: 'Surgical',
    seoTitle: 'Orthopedic Surgery Billing and Coding | DevMedSynx',
    seoDescription:
      'Orthopedic surgery billing for laterality, implants, and global periods. CPT and modifier review for joints, fracture care, and arthroscopy.',
    h1: 'Orthopedic surgery billing with laterality and implants on the claim',
    lede: 'Ortho surgery claims fail on laterality, implant documentation, and fracture care that was not truly global. We code the op note, the hardware, and the post-op window with payer-specific implant rules.',
    intro: [
      'Orthopedic surgery billing needs a side, a site, and a clear decision between restorative fracture care and an E/M plus cast. Implants and trays have payer-specific HCPCS. Arthroscopy add-ons are tightly edited. A missing RT/LT or a vague implant line is an easy denial.',
      'We assign laterality, check NCCI on shoulder and knee scopes, and keep the global period honest. Hardware and allograft lines go out only with invoice or implant-log support when the payer asks for it.',
    ],
    focuses: [
      { t: 'Laterality', d: 'RT, LT, and 50 applied from the op note, not the schedule.' },
      { t: 'Fracture care', d: 'Global versus itemized casting decided from the treatment plan.' },
      { t: 'Implants', d: 'HCPCS and invoices attached when the contract requires them.' },
    ],
    codes: [
      { t: '29827 / 29881', d: 'Shoulder and knee arthroscopy matched to the structures repaired.' },
      { t: '27447 / 27130', d: 'Arthroplasty with implant documentation on file.' },
      { t: 'Modifiers RT/LT/50', d: 'Side and bilateral rules applied before submit.' },
    ],
    denials: [
      { t: 'Missing laterality', d: 'Joint procedure billed without RT, LT, or 50.' },
      { t: 'Scope unbundling', d: 'Inclusive arthroscopy codes billed as extras.' },
      { t: 'Implant without log', d: 'Device line rejected because the implant record was not attached.' },
    ],
    faqs: [
      {
        q: 'How do you bill bilateral orthopedic procedures?',
        a: 'When both sides are documented, we follow the payer rule for modifier 50 versus RT and LT on two lines. We do not guess from the booking sheet.',
      },
      {
        q: 'Do you handle orthopedic implant billing?',
        a: 'Yes. We map implants to the HCPCS the contract allows and attach invoices or logs when the payer requires them.',
      },
      {
        q: 'Is orthopedic surgery billing HIPAA compliant?',
        a: 'Yes. Op notes and implant logs stay in the billing workspace with limited access.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'payment-posting'],
  },
  {
    name: 'Orthopedics',
    short: 'Orthopedics',
    slug: 'orthopedics',
    category: 'Surgical',
    seoTitle: 'Orthopedic Billing Services | DevMedSynx',
    seoDescription:
      'Orthopedics billing for injections, fracture follow-up, and office procedures. Laterality, imaging, and therapy referrals coded from the note.',
    h1: 'Orthopedics billing for clinic procedures, not just the OR',
    lede: 'Clinic orthopedics is injections, fracture follow-up, bracing, and in-office procedures. We code laterality, ultrasound guidance, and same-day E/M only when the note separates the work.',
    intro: [
      'Non-operative orthopedics loses money on joint injections billed without laterality, guidance that was never documented, and E/M billed with every injection by default. Fracture follow-up inside a global is another silent leak. The note has to show what was evaluated versus what was the procedure.',
      'We code injections, casts, braces, and in-office procedures against LCD rules for image guidance. Same-day E/M gets modifier 25 only when a significant, separate evaluation is in the chart.',
    ],
    focuses: [
      { t: 'Joint injections', d: 'Site, side, and drug units taken from the procedure note.' },
      { t: 'Guidance', d: 'Ultrasound or fluoro billed only when images and medical necessity are documented.' },
      { t: 'Clinic E/M', d: 'Modifier 25 reserved for work beyond the injection itself.' },
    ],
    codes: [
      { t: '20610 / 20611', d: 'Major joint injection with or without ultrasound guidance.' },
      { t: '20550 / 20551', d: 'Tendon sheath and origin injections from the site in the note.' },
      { t: 'L codes', d: 'Bracing billed with the fitting and medical necessity documented.' },
    ],
    denials: [
      { t: 'No laterality', d: 'Injection billed without RT or LT.' },
      { t: 'Guidance LCD', d: 'Ultrasound billed where the payer requires failed landmark attempts.' },
      { t: 'E/M with every shot', d: 'Office visit denied as included in the procedure.' },
    ],
    faqs: [
      {
        q: 'Can you bill an office visit with an orthopedic injection?',
        a: 'Yes, when the visit evaluates a new or separately significant problem. A planned injection-only encounter is usually the procedure alone.',
      },
      {
        q: 'Do you code ultrasound-guided injections?',
        a: 'When the note includes medical necessity and image documentation. We do not add guidance from the supply list.',
      },
      {
        q: 'Is orthopedics billing HIPAA compliant?',
        a: 'Yes. Procedure notes and images used for coding stay in the billing workspace.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'virtual-medical-assistant'],
  },
  {
    name: 'Plastic Surgery',
    short: 'Plastic Surgery',
    slug: 'plastic-surgery',
    category: 'Surgical',
    seoTitle: 'Plastic Surgery Billing | Cosmetic vs Reconstructive',
    seoDescription:
      'Plastic surgery billing that separates cosmetic from reconstructive claims. Prior auth, photos, and CPT review for flaps, repairs, and breast work.',
    h1: 'Plastic surgery billing that keeps cosmetic off the insurance claim',
    lede: 'Payers deny reconstructive work when it reads as cosmetic. We separate self-pay cosmetic from covered reconstructive cases, attach photos and auth, and code flaps and repairs from the op note.',
    intro: [
      'Plastic surgery billing is a coverage question first. Cosmetic cases should never hit a payer. Reconstructive cases need a functional diagnosis, photos, and often a prior authorization. Mixed cases need a clear split so the patient portion is not billed as if it were covered.',
      'We code repairs, flaps, grafts, and breast procedures from the op note, apply adjacent tissue and lesion-size rules, and hold claims that are missing auth or photo documentation.',
    ],
    focuses: [
      { t: 'Coverage split', d: 'Cosmetic stays self-pay. Reconstructive goes to the payer with proof.' },
      { t: 'Prior auth', d: 'Auth numbers on the claim before submit, not after the denial.' },
      { t: 'Repair rules', d: 'Lesion size, location, and flap versus linear repair taken from the note.' },
    ],
    codes: [
      { t: '14000-14302', d: 'Adjacent tissue transfer by size and site.' },
      { t: '19316 / 19318', d: 'Breast procedures with reconstructive indication documented.' },
      { t: 'Modifier 52 / 53', d: 'Reduced or discontinued services explained in the op note.' },
    ],
    denials: [
      { t: 'Cosmetic label', d: 'Functional diagnosis and photos were not on the first submit.' },
      { t: 'No auth', d: 'Payer required authorization that was never obtained.' },
      { t: 'Size mismatch', d: 'Repair code does not match the documented defect size.' },
    ],
    faqs: [
      {
        q: 'How do you separate cosmetic and reconstructive plastic surgery billing?',
        a: 'Cosmetic encounters are self-pay and never filed. Reconstructive cases get a functional diagnosis, photos, and auth before the claim goes out.',
      },
      {
        q: 'Do you handle prior authorization for plastic surgery?',
        a: 'We flag cases that need auth, keep the number on the claim, and hold filing until the auth is on the file.',
      },
      {
        q: 'Is plastic surgery billing HIPAA compliant?',
        a: 'Yes. Clinical photos used for medical necessity stay in the billing workspace, not in email threads.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'virtual-medical-assistant'],
  },
  {
    name: 'Urology',
    short: 'Urology',
    slug: 'urology',
    category: 'Surgical',
    seoTitle: 'Urology Billing Services & Coding | DevMedSynx',
    seoDescription:
      'Urology billing for cystoscopy, stones, prostate, and in-office procedures. CPT, laterality, and drug administration review from the note.',
    h1: 'Urology billing for scopes, stones, and in-office procedures',
    lede: 'Urology mixes facility cases with a high volume of in-office procedures. We code cystoscopy, stone work, prostate procedures, and bladder instillations from the note, including drugs and laterality.',
    intro: [
      'Urology billing breaks on inclusive cystoscopy, missing laterality for stones and stents, and bladder drugs billed without the administration code. Prostate procedures have their own global and imaging rules. The op note and the procedure note have to name the structures entered.',
      'We check NCCI on diagnostic versus therapeutic cystoscopy, apply laterality to ureteral work, and keep J codes tied to documented waste and units.',
    ],
    focuses: [
      { t: 'Cystoscopy edits', d: 'Diagnostic scope not billed with an inclusive therapeutic code.' },
      { t: 'Stone and stent', d: 'Laterality and approach taken from the op note.' },
      { t: 'Bladder drugs', d: 'Instillation and drug units paired on the same date.' },
    ],
    codes: [
      { t: '52000 / 52204', d: 'Cystoscopy and biopsy when both are separately supported.' },
      { t: '52356', d: 'Ureteroscopy with lithotripsy and stent when documented.' },
      { t: '51720 + J code', d: 'Bladder instillation with the drug line attached.' },
    ],
    denials: [
      { t: 'Inclusive scope', d: 'Diagnostic cystoscopy billed with a therapeutic code that includes it.' },
      { t: 'No laterality', d: 'Ureteral procedure missing RT or LT.' },
      { t: 'Drug without admin', d: 'J code billed without the instillation procedure.' },
    ],
    faqs: [
      {
        q: 'Do you code in-office urology procedures as well as facility cases?',
        a: 'Yes. Cystoscopy, instillations, urodynamics, and prostate procedures are coded from the procedure note, including drugs and supplies the payer allows.',
      },
      {
        q: 'How do you handle laterality for stents and stones?',
        a: 'From the op note. RT, LT, or 50 is applied to the side that was treated, not to the clinic booking.',
      },
      {
        q: 'Is urology billing HIPAA compliant?',
        a: 'Yes. Procedure notes and images used for coding stay under limited access.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'payment-posting'],
  },
  {
    name: 'Cardiology (Cardiovascular Medicine)',
    short: 'Cardiology',
    slug: 'cardiology',
    category: 'Medical Specialties',
    seoTitle: 'Cardiology Billing Services & Coding | DevMedSynx',
    seoDescription:
      'Cardiology billing for E/M, stress tests, echoes, and cath. Global versus professional components and NCCI review for cardiovascular claims.',
    h1: 'Cardiology billing for globals, tests, and the cath lab',
    lede: 'Cardiology claims fail when a test is billed global from an office that only read it, or when a cath add-on is unbundled. We code E/M, diagnostics, and interventions from the report, not the schedule.',
    intro: [
      'Cardiology billing is component work. Stress, echo, Holter, and nuclear studies can be professional, technical, or global. Cath and PCI have dense NCCI edits and device lines. Same-day E/M with a test needs a separately documented evaluation. A default global on every study is a recoup waiting to happen.',
      'We set 26 and TC from where the work was done, pair diagnoses to the indication, and keep device and add-on codes inside the NCCI pairs that still allow them.',
    ],
    focuses: [
      { t: '26 / TC split', d: 'Professional and technical billed from who owned the equipment and the read.' },
      { t: 'Stress and echo', d: 'Indication and report elements checked before the claim is built.' },
      { t: 'Cath and PCI', d: 'Vessels, devices, and add-ons taken from the cath report.' },
    ],
    codes: [
      { t: '93306 / 93015', d: 'Echo and stress with the right component modifier.' },
      { t: '93458 / 92928', d: 'Cath and stent coded from vessels treated.' },
      { t: '93224 / 93268', d: 'Monitoring studies with duration matching the report.' },
    ],
    denials: [
      { t: 'Wrong component', d: 'Global billed when only the read or only the technical was performed.' },
      { t: 'No indication', d: 'Test denied for a diagnosis that does not meet LCD.' },
      { t: 'Unbundled PCI', d: 'Add-on codes that the base procedure already includes.' },
    ],
    faqs: [
      {
        q: 'Do you bill cardiology tests as global, professional, or technical?',
        a: 'From who did the work. If the practice owns the equipment and the read, it is global. If only the interpretation is yours, we bill 26. If only the technical is yours, we bill TC.',
      },
      {
        q: 'Can you handle cath lab coding?',
        a: 'Yes. We code from the cath report: vessels, interventions, devices, and add-ons, then run NCCI before submit.',
      },
      {
        q: 'Is cardiology billing HIPAA compliant?',
        a: 'Yes. Reports and tracings used for coding stay in the billing workspace.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'credentialing'],
  },
  {
    name: 'Gastroenterology',
    short: 'GI',
    slug: 'gastroenterology',
    category: 'Medical Specialties',
    seoTitle: 'Gastroenterology Billing Services | DevMedSynx',
    seoDescription:
      'GI billing for colonoscopy, EGD, and screening versus diagnostic rules. CPT, modifiers, and pathology pairing from the endoscopy report.',
    h1: 'GI billing that gets screening versus diagnostic right',
    lede: 'Colonoscopy and EGD claims fail when a screening becomes diagnostic without the right modifiers, or when polypectomy method is guessed. We code from the endoscopy report, including pathology.',
    intro: [
      'Gastroenterology billing turns on intent. A screening colonoscopy that finds a polyp still needs the screening diagnosis and the PT or 33 modifier on many payers. Diagnostic exams need a symptom diagnosis. Snare, cold forceps, and ablation are different codes. Guessing the tool from a superbill is how recoups start.',
      'We read the endoscopy report for extent, findings, and method, pair pathology when it changes the story, and keep anesthesia or moderate sedation on the lines the payer allows.',
    ],
    focuses: [
      { t: 'Screening rules', d: 'PT, 33, and screening ICD-10 kept even when a polyp is removed.' },
      { t: 'Polyp method', d: 'Snare, forceps, or ablation taken from the report, not the habit list.' },
      { t: 'EGD pairing', d: 'Same-day EGD and colonoscopy checked against NCCI and medical necessity.' },
    ],
    codes: [
      { t: '45378 / 45385', d: 'Diagnostic colonoscopy versus snare polypectomy.' },
      { t: 'G0105 / G0121', d: 'Medicare screening codes when the intent is screening.' },
      { t: '43239', d: 'EGD with biopsy when tissue is documented.' },
    ],
    denials: [
      { t: 'Lost screening', d: 'Patient billed a deductible because the screening modifier was dropped.' },
      { t: 'Wrong polyp code', d: 'Method in the report does not match the CPT on the claim.' },
      { t: 'Incomplete scope', d: 'Failed or incomplete exam billed as a complete study.' },
    ],
    faqs: [
      {
        q: 'How do you bill a screening colonoscopy that finds a polyp?',
        a: 'The screening intent stays on the claim with the payer’s screening modifier and diagnosis. The polypectomy is added from the method in the report.',
      },
      {
        q: 'Do you code from the endoscopy report?',
        a: 'Yes. Extent, findings, method, and completeness come from the report. Superbills are a hint only.',
      },
      {
        q: 'Is GI billing HIPAA compliant?',
        a: 'Yes. Endoscopy reports and pathology used for coding stay under limited access.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'payment-posting'],
  },
  {
    name: 'Hematology/Oncology',
    short: 'Hem/Onc',
    slug: 'hematology-oncology',
    category: 'Medical Specialties',
    seoTitle: 'Oncology Billing Services | Hematology | DevMedSynx',
    seoDescription:
      'Hematology and oncology billing for chemo administration, J codes, and E/M. Drug units, waste, and infusion hierarchy reviewed from the flow sheet.',
    h1: 'Hematology and oncology billing from the infusion flow sheet',
    lede: 'Oncology claims fail on infusion hierarchy, drug units, and waste. We code administration and J codes from the flow sheet so initial, sequential, and concurrent hours match the clock.',
    intro: [
      'Hematology and oncology billing is a clock and a vial. Initial infusion, sequential, concurrent, and hydration have a hierarchy. Drug units must match the dose and documented waste. A default “chemo admin” on every chair hour is an audit target. E/M on infusion days needs a separately documented evaluation.',
      'We build claims from the flow sheet and the order: start and stop times, route, dose, waste, and diagnosis for medical necessity. J codes and administration stay paired.',
    ],
    focuses: [
      { t: 'Infusion hierarchy', d: 'Initial, sequential, and concurrent chosen from the longest chemo or the payer rule.' },
      { t: 'Drug units', d: 'Dose and waste taken from the flow sheet and the vial size.' },
      { t: 'Same-day E/M', d: 'Billed only when a significant, separate evaluation is in the note.' },
    ],
    codes: [
      { t: '96413 / 96415', d: 'Chemo infusion initial hour and additional hours.' },
      { t: '96365 / 96367', d: 'Therapeutic infusions when the drug is not chemo.' },
      { t: 'J codes + JW/JZ', d: 'Waste or no-waste reported the way the payer requires.' },
    ],
    denials: [
      { t: 'Wrong initial', d: 'Hydration billed as the initial service when chemo was given.' },
      { t: 'Unit mismatch', d: 'J code units do not match the documented dose.' },
      { t: 'Missing waste', d: 'Discarded drug not reported with JW where required.' },
    ],
    faqs: [
      {
        q: 'Do you code chemotherapy from the flow sheet?',
        a: 'Yes. Start and stop times, route, dose, and waste come from the flow sheet and the order, not from a standing charge ticket.',
      },
      {
        q: 'How do you handle JW and JZ drug waste modifiers?',
        a: 'We follow the payer and CMS rule in force for that date: discarded units with JW, or JZ when none was discarded, matching the vial documentation.',
      },
      {
        q: 'Is hematology oncology billing HIPAA compliant?',
        a: 'Yes. Flow sheets and orders stay in the billing workspace with limited access.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'payment-posting'],
  },
  {
    name: 'Rheumatology',
    short: 'Rheumatology',
    slug: 'rheumatology',
    category: 'Medical Specialties',
    seoTitle: 'Rheumatology Billing and Infusion Coding | DevMedSynx',
    seoDescription:
      'Rheumatology billing for biologics, infusions, and joint injections. J codes, administration, and prior auth review for specialty drugs.',
    h1: 'Rheumatology billing for biologics, infusions, and joint work',
    lede: 'Rheumatology revenue sits in specialty drugs. We code infusions, injections, and J codes from the order and the flow sheet, and we do not file a biologic without the auth on the claim.',
    intro: [
      'Rheumatology billing is prior auth and units. Infused and injected biologics need the right J code, administration, and diagnosis that matches the LCD or policy. Joint injections still need laterality. An E/M on every infusion day without a separate note is a common denial.',
      'We keep auth numbers on the claim, match units to the dose, and code administration from start and stop times. In-office injections and infusions stay on the same desk as the E/M work.',
    ],
    focuses: [
      { t: 'Biologic auth', d: 'Authorization on the file before the drug claim is submitted.' },
      { t: 'Infusion coding', d: 'Hierarchy and hours taken from the flow sheet.' },
      { t: 'Joint injections', d: 'Site and side documented before 20610 or 20611 goes out.' },
    ],
    codes: [
      { t: '96413 / 96365', d: 'Chemo-class versus therapeutic infusion from the drug type.' },
      { t: 'J codes', d: 'Biologic units matched to the dose and vial.' },
      { t: '20610 / 20611', d: 'Joint injection with laterality and guidance rules.' },
    ],
    denials: [
      { t: 'No auth', d: 'Specialty drug filed without a valid authorization.' },
      { t: 'Diagnosis LCD', d: 'Indication on the claim does not match the policy.' },
      { t: 'Admin without drug', d: 'Infusion code billed without the J code, or the reverse.' },
    ],
    faqs: [
      {
        q: 'Do you handle prior authorization for rheumatology biologics?',
        a: 'We keep the auth on the claim and hold the drug line if the number is missing. The clinic still owns clinical requests. We own the claim gate.',
      },
      {
        q: 'Can you bill an office visit on an infusion day?',
        a: 'Yes, when a significant, separately identifiable evaluation is documented. A chair-only visit is the infusion and the drug.',
      },
      {
        q: 'Is rheumatology billing HIPAA compliant?',
        a: 'Yes. Orders and flow sheets stay in the billing workspace.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'virtual-medical-assistant'],
  },
  {
    name: 'Allergy & Immunology',
    short: 'Allergy',
    slug: 'allergy-immunology',
    category: 'Medical Specialties',
    seoTitle: 'Allergy and Immunology Billing | Shot and Test Coding',
    seoDescription:
      'Allergy billing for testing, immunotherapy, and biologics. CPT units for venoms, antigens, and administration matched to the shot record.',
    h1: 'Allergy billing for testing, shots, and biologic doses',
    lede: 'Allergy claims fail when test units, vial prep, and injection administration are mixed up. We code from the test sheet and the shot record so antigens, venoms, and biologics stay on the right lines.',
    intro: [
      'Allergy and immunology billing is a unit sport. Percutaneous and intradermal tests have caps. Vial preparation and injection administration are different codes. Venoms are not the same as environmental antigens. Biologics add J codes and often an auth. Collapsing those into one “allergy shot” charge is how denials stack.',
      'We take units from the test sheet and the injection log, apply payer caps, and keep preparation versus administration split.',
    ],
    focuses: [
      { t: 'Test units', d: 'Percutaneous and intradermal counts taken from the sheet, within payer caps.' },
      { t: 'Immunotherapy', d: 'Vial prep and injection billed as separate, documented services.' },
      { t: 'Biologics', d: 'J codes and auth for omalizumab and similar agents when given in office.' },
    ],
    codes: [
      { t: '95004 / 95024', d: 'Percutaneous and intradermal tests by antigen count.' },
      { t: '95165 / 95115', d: 'Antigen prep and injection administration.' },
      { t: '95130-95134', d: 'Venom immunotherapy when venoms are documented.' },
    ],
    denials: [
      { t: 'Over-cap tests', d: 'More antigens billed than the payer allows on one day.' },
      { t: 'Prep plus shot', d: 'Preparation billed without a documented vial or dose.' },
      { t: 'Venom mix-up', d: 'Environmental codes used for venom doses.' },
    ],
    faqs: [
      {
        q: 'How do you count allergy testing units?',
        a: 'From the test sheet. Each antigen is a unit, then we apply the payer’s daily cap. We do not inflate counts from a standing order.',
      },
      {
        q: 'Do you separate vial preparation and injection administration?',
        a: 'Yes. 95165 and the injection codes are different work. Both need documentation on the date of service.',
      },
      {
        q: 'Is allergy billing HIPAA compliant?',
        a: 'Yes. Test sheets and shot records stay in the billing workspace.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'payment-posting'],
  },
  {
    name: 'Neurology',
    short: 'Neurology',
    slug: 'neurology',
    category: 'Medical Specialties',
    seoTitle: 'Neurology Medical Billing & Coding Services | DevMedSynx',
    seoDescription:
      'Neurology medical billing services and coding for EMG, NCS, EEG, Botox and complex E/M. A neurology billing company that codes from the report, works denials and supports practices nationwide.',
    h1: 'Neurology billing for studies, Botox, and complex visits',
    lede: 'Neurology mixes long E/M, diagnostic studies, and chemodenervation. We code EMG, EEG, and Botox from the report, and we keep 26 and TC honest when the practice does not own the lab.',
    intro: [
      'Neurology billing fails when EMG needles and nerves are undercounted, when EEG duration does not match the report, or when Botox units and sites are guessed. Complex E/M is often undercoded because the note is long but the problems are not counted. Component modifiers matter when studies are read off-site.',
      'We code studies from the report, pair Botox J codes to documented units and sites, and set E/M from MDM or time.',
    ],
    focuses: [
      { t: 'EMG / NCS', d: 'Nerves and needles counted from the report, within NCCI limits.' },
      { t: 'EEG duration', d: 'Routine versus prolonged codes matched to recorded time.' },
      { t: 'Chemodenervation', d: 'Sites, units, and guidance taken from the procedure note.' },
    ],
    codes: [
      { t: '95886 / 95911', d: 'Needle EMG and nerve conduction counts from the study.' },
      { t: '95816 / 95700', d: 'EEG by duration and technical versus professional work.' },
      { t: '64615 + J0585', d: 'Chemodenervation with Botox units documented.' },
    ],
    denials: [
      { t: 'Study overcount', d: 'More nerves billed than the report supports.' },
      { t: 'Wrong EEG code', d: 'Duration on the claim does not match the tracing.' },
      { t: 'Botox units', d: 'J0585 units do not match the wasted and used dose.' },
    ],
    faqs: [
      {
        q: 'Do you code EMG and nerve conduction from the report?',
        a: 'Yes. Nerve and muscle counts come from the report. We do not use a standing “full study” charge unless the report shows that work.',
      },
      {
        q: 'How do you bill Botox for migraine or dystonia?',
        a: 'From the procedure note: sites, units, waste, and the diagnosis that meets policy. Guidance is added only when documented.',
      },
      {
        q: 'Is neurology billing HIPAA compliant?',
        a: 'Yes. Study reports used for coding stay under limited access.',
      },
      {
        q: 'What does a neurology billing company do?',
        a: 'A neurology billing company codes visits and studies, submits claims, tracks prior authorizations for drugs such as Botox, posts payments, and appeals denials. The goal is that every EMG, EEG and infusion is paid at the contracted rate.',
      },
      {
        q: 'Do you provide neurology billing services outside Texas?',
        a: 'Yes. Billing is delivered remotely, so we support neurology practices across the United States, from Florida to California, with any major EHR.',
      },
      {
        q: 'Do you offer neurology billing services in Jacksonville and the rest of Florida?',
        a: 'Yes. Neurology practices in Jacksonville, Tampa, Orlando and Miami work with us remotely. We handle Florida Medicaid and Florida Blue rules, prior authorizations and the same EMG, EEG and Botox coding as everywhere else.',
      },
      {
        q: 'What should I look for in a neurology medical billing company?',
        a: 'Coders who read the actual EMG, NCS and EEG reports, a prior authorization process for Botox and infusions, clear denial reporting by payer, and pricing tied to collections. Ask for their denial rate and days in A/R.',
      },
      {
        q: 'How much do neurology billing services cost?',
        a: 'Most neurology billing services are priced as a percentage of collections. We quote after a free audit of your claims, payer mix and study volume.',
      },
      {
        q: 'Do I need new neurology billing software to work with you?',
        a: 'No. We work in the EHR and practice management system you already use, including patient billing and invoicing, so there is no software migration.',
      },
      {
        q: 'Is outsourced neurology billing better than billing software alone?',
        a: 'Software submits claims; it does not count nerves from a report, chase a Botox authorization or appeal a denial. An outsourced neurology billing service does that work for you.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'credentialing'],
  },
  {
    name: 'Dermatology',
    short: 'Dermatology',
    slug: 'dermatology',
    category: 'Medical Specialties',
    seoTitle: 'Dermatology Billing Services & Coding | DevMedSynx',
    seoDescription:
      'Dermatology billing for biopsies, destructions, and Mohs. Lesion size, site, and pathology pairing coded from the procedure note.',
    h1: 'Dermatology billing by lesion, site, and method',
    lede: 'Derm claims fail when size, site, and method are guessed from a superbill. We code biopsies, destructions, excisions, and Mohs from the procedure note and the pathology report.',
    intro: [
      'Dermatology billing is a measurement. Destruction, excision, and repair codes change with size and site. Biopsy method (tangential, punch, incisional) is not interchangeable. Mohs has its own stages and blocks. Cosmetic lesions should never ride on a medical claim. Pathology has to come back before some codes are finalized.',
      'We hold surgical codes that depend on path, apply NCCI on same-site work, and keep cosmetic encounters off the payer file.',
    ],
    focuses: [
      { t: 'Size and site', d: 'Lesion measurements and anatomic site taken from the note.' },
      { t: 'Method', d: 'Shave, punch, excision, or destruction chosen from the procedure, not a list.' },
      { t: 'Mohs stages', d: 'Stages and blocks counted from the Mohs map.' },
    ],
    codes: [
      { t: '11102 / 11104', d: 'Tangential and punch biopsy as documented.' },
      { t: '17000 / 17110', d: 'Pre-malignant and benign destruction by count.' },
      { t: '17311 / 17312', d: 'Mohs first stage and additional stages.' },
    ],
    denials: [
      { t: 'Size mismatch', d: 'Excision code does not match the documented diameter.' },
      { t: 'Same-site bundle', d: 'Biopsy and destruction on one lesion billed as two services.' },
      { t: 'Cosmetic filed', d: 'Elective lesion billed to insurance without a medical diagnosis.' },
    ],
    faqs: [
      {
        q: 'Do you wait for pathology before dropping dermatology claims?',
        a: 'When the CPT depends on benign versus malignant, yes. We hold those lines until path is back so the claim does not have to be corrected later.',
      },
      {
        q: 'How do you code multiple lesions on the same day?',
        a: 'Each lesion is sized and sited from the note. Add-on and unit rules are applied. Same-lesion biopsy plus destruction is not billed as two primaries.',
      },
      {
        q: 'Is dermatology billing HIPAA compliant?',
        a: 'Yes. Photos and pathology used for coding stay in the billing workspace.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'healthcare-seo'],
  },
  {
    name: 'Pain Management',
    short: 'Pain',
    slug: 'pain-management',
    category: 'Medical Specialties',
    seoTitle: 'Pain Management Billing and Coding | DevMedSynx',
    seoDescription:
      'Pain management billing for ESI, facet, SIJ, and ablation. LCD, laterality, and imaging guidance coded from the procedure note.',
    h1: 'Pain management billing that follows LCD and laterality',
    lede: 'Interventional pain claims fail on level, laterality, and guidance. We code ESI, facet, SIJ, and ablation from the procedure note and the payer LCD, not from a standing charge sheet.',
    intro: [
      'Pain management billing is policy-heavy. Epidurals, facets, SI joints, and RF ablation have frequency limits, diagnosis lists, and required imaging. Levels and sides must match the note. A bilateral 50 on a payer that wants RT and LT is an instant reject. Same-day E/M is often included.',
      'We apply LCD, count levels, attach the procedure note on first submit when the payer asks, and keep guidance codes only when imaging is documented.',
    ],
    focuses: [
      { t: 'LCD first', d: 'Diagnosis, frequency, and prior conservative care checked before submit.' },
      { t: 'Levels and sides', d: 'Counted from the procedure note, then billed the way that payer wants.' },
      { t: 'Guidance', d: 'Fluoro or ultrasound added only with documented imaging.' },
    ],
    codes: [
      { t: '64483 / 64493', d: 'Transforaminal ESI and facet injections by level.' },
      { t: '27096 / 64635', d: 'SIJ injection and RF ablation when policy is met.' },
      { t: '77003 / 77002', d: 'Fluoro guidance when separately allowed.' },
    ],
    denials: [
      { t: 'Frequency LCD', d: 'Repeat injection inside the payer’s waiting period.' },
      { t: 'Level mismatch', d: 'More levels billed than the note describes.' },
      { t: 'No imaging', d: 'Guidance billed without a stored image or report.' },
    ],
    faqs: [
      {
        q: 'Do you check LCD before filing pain management injections?',
        a: 'Yes. Diagnosis, frequency, and conservative-care requirements are checked against the payer policy for that date of service.',
      },
      {
        q: 'How do you bill bilateral facet or SIJ procedures?',
        a: 'From the note, then in the format that payer wants: modifier 50 or RT and LT. We do not force one style on every plan.',
      },
      {
        q: 'Is pain management billing HIPAA compliant?',
        a: 'Yes. Procedure notes and images stay in the billing workspace.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'credentialing'],
  },
  {
    name: 'Gynecology/Obstetrics',
    short: 'OB/GYN',
    slug: 'gynecology-obstetrics',
    category: "Women's Health",
    seoTitle: 'OB GYN Billing Services | Global Maternity | DevMedSynx',
    seoDescription:
      'OB/GYN billing for global maternity, deliveries, and gyn procedures. Antepartum, postpartum, and outside-global E/M coded from the record.',
    h1: 'OB/GYN billing that keeps the maternity global honest',
    lede: 'Maternity claims fail when antepartum, delivery, and postpartum are split the wrong way, or when a gyn procedure is billed inside a global that already includes it. We code from the prenatal record and the op note.',
    intro: [
      'OB/GYN billing is two books. Obstetrics is a global package: antepartum visits, delivery, and postpartum. Transfers, late entry, and deliveries only need the partial-care codes. Gynecology is procedures, colposcopy, and office E/M with its own NCCI. Mixing those books is how a delivery claim and an office claim collide.',
      'We set the global from the prenatal record, bill outside-global problems with the right modifiers, and code gyn surgery from the op note including laterality when it applies.',
    ],
    focuses: [
      { t: 'Maternity global', d: 'Antepartum, delivery, and postpartum packaged unless the record says otherwise.' },
      { t: 'Transfers', d: 'Partial care coded when the patient entered or left mid-pregnancy.' },
      { t: 'Gyn procedures', d: 'Colposcopy, hysteroscopy, and surgery coded from the note, not the global.' },
    ],
    codes: [
      { t: '59400 / 59510', d: 'Vaginal and cesarean global packages when the practice did the full care.' },
      { t: '59425 / 59426', d: 'Antepartum-only care by visit count.' },
      { t: '57454 / 58558', d: 'Colposcopy and hysteroscopy from the procedure note.' },
    ],
    denials: [
      { t: 'Double global', d: 'Delivery billed global when antepartum was already paid elsewhere.' },
      { t: 'Included E/M', d: 'Routine prenatal visit billed outside the package.' },
      { t: 'Gyn inside OB', d: 'Unrelated gyn procedure missing modifier 24 or 79.' },
    ],
    faqs: [
      {
        q: 'How do you bill global maternity versus delivery only?',
        a: 'If the practice provided antepartum, delivery, and postpartum, we use the global. If the patient transferred in or out, we use the partial-care codes that match the visit count and the delivery work.',
      },
      {
        q: 'Can you bill a problem visit during prenatal care?',
        a: 'Yes, when the problem is unrelated to routine maternity and the note supports it. Related routine visits stay in the global.',
      },
      {
        q: 'Is OB/GYN billing HIPAA compliant?',
        a: 'Yes. Prenatal records and op notes stay in the billing workspace with limited access.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'credentialing'],
  },
  {
    name: 'Reproductive Endocrinology',
    short: 'REI',
    slug: 'reproductive-endocrinology',
    category: "Women's Health",
    seoTitle: 'Reproductive Endocrinology and IVF Billing | DevMedSynx',
    seoDescription:
      'REI and IVF billing for cycles, ultrasounds, and lab. Insurance versus self-pay split, prior auth, and CPT review for fertility services.',
    h1: 'REI billing that keeps IVF cycles off the wrong payer',
    lede: 'Fertility billing is a coverage maze. We split insured services from self-pay cycle fees, attach auth, and code monitoring ultrasounds and procedures from the cycle record.',
    intro: [
      'Reproductive endocrinology billing fails when a self-pay IVF cycle is filed to a plan that excludes it, or when monitoring ultrasounds are billed without the cycle diagnosis the payer wants. Some states mandate coverage. Most do not. Lab, anesthesia, and facility fees often sit on different tax IDs.',
      'We map each charge to insurance or self-pay from the benefit check, keep auth on covered lines, and code retrieval, transfer, and monitoring from the cycle chart.',
    ],
    focuses: [
      { t: 'Benefit split', d: 'Covered diagnostics versus excluded cycle fees decided before the claim.' },
      { t: 'Cycle coding', d: 'Retrieval, transfer, and monitoring taken from the IVF record.' },
      { t: 'Auth', d: 'Mandated or elective coverage filed only with the auth on the line.' },
    ],
    codes: [
      { t: '58970 / 58974', d: 'Retrieval and embryo transfer when the practice bills them.' },
      { t: '76830 / 76857', d: 'Monitoring ultrasounds matched to medical necessity.' },
      { t: '89250-89398', d: 'Lab codes only when this tax ID owns the lab work.' },
    ],
    denials: [
      { t: 'Exclusion filed', d: 'IVF cycle billed to a plan that excludes infertility treatment.' },
      { t: 'Unbundled monitoring', d: 'Daily ultrasounds billed against a pack the payer considers inclusive.' },
      { t: 'Wrong tax ID', d: 'Lab or facility billed under the physician group in error.' },
    ],
    faqs: [
      {
        q: 'Do you bill IVF to insurance or as self-pay?',
        a: 'From the benefit check. Covered diagnostics and mandated benefits go to the payer with auth. Excluded cycle fees stay self-pay and are never filed as if they were covered.',
      },
      {
        q: 'Can you bill monitoring ultrasounds during a cycle?',
        a: 'When the payer covers them and the diagnosis and frequency meet policy. Some contracts bundle monitoring into a case rate.',
      },
      {
        q: 'Is REI billing HIPAA compliant?',
        a: 'Yes. Cycle records stay in the billing workspace. We do not put fertility details into marketing tools.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'virtual-receptionist'],
  },
  {
    name: 'Psychiatry',
    short: 'Psychiatry',
    slug: 'psychiatry',
    category: 'Behavioral Health',
    seoTitle: 'Psychiatry Billing Services & Coding | DevMedSynx',
    seoDescription:
      'Psychiatry billing for time-based E/M, psychotherapy add-on, and med management. CPT 99214, 90833, and 90837 review from the note.',
    h1: 'Psychiatry billing that matches time and add-on psychotherapy',
    lede: 'Psych claims fail when time is missing, when add-on therapy is guessed, or when a 90837 is billed without a long enough note. We code E/M, therapy, and med management from documented minutes.',
    intro: [
      'Psychiatry billing is time and a second service. Med management can be E/M. Psychotherapy can stand alone or add on. Interactive complexity and crisis codes have their own tests. A clock that is not in the note cannot support 90837. Telehealth place of service and modifiers have to match the platform and the payer.',
      'We take minutes from the note, apply add-on therapy only when both services are documented, and keep telehealth modifiers current for that date of service.',
    ],
    focuses: [
      { t: 'Time in the note', d: 'Total minutes on the date of service before a time-based code is used.' },
      { t: 'Add-on therapy', d: '90833 or 90836 only when E/M and psychotherapy are both documented.' },
      { t: 'Telehealth', d: 'POS and modifiers matched to the payer rule for that date.' },
    ],
    codes: [
      { t: '99213-99215', d: 'Med management E/M by MDM or time.' },
      { t: '90833 / 90836', d: 'Psychotherapy add-on by minute band.' },
      { t: '90837', d: '60-minute psychotherapy when the note supports it.' },
    ],
    denials: [
      { t: 'No time', d: '90837 or add-on therapy billed without minutes in the note.' },
      { t: 'Double service', d: 'Standalone therapy and E/M billed when an add-on was required.' },
      { t: 'Telehealth POS', d: 'Place of service or modifier does not match the payer’s telehealth policy.' },
    ],
    faqs: [
      {
        q: 'When do you use a psychotherapy add-on instead of a standalone 90837?',
        a: 'When the psychiatrist also provided a separately identifiable E/M. The therapy minutes are the add-on. If there was no E/M, the therapy code stands alone.',
      },
      {
        q: 'Do you bill psychiatry telehealth?',
        a: 'Yes. We apply the POS and modifier the payer requires for that date and keep the place of service honest to where the patient was.',
      },
      {
        q: 'Is psychiatry billing HIPAA compliant?',
        a: 'Yes. Psychotherapy notes used for coding stay in the billing workspace. We do not extract session content into marketing tools.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'virtual-medical-assistant'],
  },
  {
    name: 'Mental Health Counseling',
    short: 'Mental Health',
    slug: 'mental-health-counseling',
    category: 'Behavioral Health',
    seoTitle: 'Mental Health Billing Services | Behavioral Health',
    seoDescription:
      'Mental health and behavioral health billing services for therapists and counselors: 90832, 90834, 90837, telehealth and diagnosis coded from the session note.',
    h1: 'Mental health billing services from the session minutes',
    lede: 'Counseling claims fail when the minute band does not match the note, or when telehealth is billed like an in-room visit. We code 90832, 90834, and 90837 from documented time and keep diagnosis pairing honest.',
    intro: [
      'Mental health counseling billing is a minute band and a covered diagnosis. 90832, 90834, and 90837 are not interchangeable. Family and group codes are different work. Collaborative care and incident-to rules apply when a physician is in the group. Telehealth still needs the right POS and modifier after the PHE rules changed.',
      'We take start and stop or total time from the note, apply the band, and do not upcode a 38-minute session to 90837.',
    ],
    focuses: [
      { t: 'Minute bands', d: '90832, 90834, and 90837 chosen from documented time, not the schedule slot.' },
      { t: 'Covered diagnosis', d: 'ICD-10 that the plan treats as a mental health benefit.' },
      { t: 'Telehealth', d: 'POS and modifiers updated to the current payer rule.' },
    ],
    codes: [
      { t: '90832 / 90834 / 90837', d: 'Individual psychotherapy by documented minutes.' },
      { t: '90846 / 90847', d: 'Family therapy with or without the patient.' },
      { t: '90853', d: 'Group therapy when a group note exists.' },
    ],
    denials: [
      { t: 'Time short', d: '90837 billed for a session under the minute threshold.' },
      { t: 'Non-covered DX', d: 'Z-code or non-payable diagnosis as the primary.' },
      { t: 'Telehealth reject', d: 'Old POS 02/10 pairing that the payer no longer accepts.' },
    ],
    faqs: [
      {
        q: 'Who can bill for mental health services?',
        a: 'Licensed providers credentialed with the payer: psychiatrists, psychologists, licensed clinical social workers (LCSW), licensed professional counselors (LPC/LPCC), marriage and family therapists (LMFT) and psychiatric nurse practitioners. Medicare also enrolls LMFTs and mental health counselors since 2024. Each payer sets its own rules, so credentialing comes first.',
      },
      {
        q: 'What time is required to bill 90837?',
        a: 'The note needs minutes that meet the 90837 band, typically 53 minutes or more of psychotherapy. We do not bill 90837 from a 45-minute slot if the note is shorter.',
      },
      {
        q: 'Do you bill telehealth counseling?',
        a: 'Yes. We use the place of service and modifier the payer requires on that date and keep the patient location honest.',
      },
      {
        q: 'Is mental health counseling billing HIPAA compliant?',
        a: 'Yes. Session notes stay in the billing workspace. We do not use psychotherapy content in analytics or marketing.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'virtual-receptionist'],
  },
  {
    name: 'Emergency Medicine',
    short: 'Emergency',
    slug: 'emergency-medicine',
    category: 'Hospital & Diagnostics',
    seoTitle: 'Emergency Medicine Billing and Coding | DevMedSynx',
    seoDescription:
      'Emergency medicine billing for ED E/M 99281-99285, critical care, and procedures. Facility versus professional split and modifier 25 review.',
    h1: 'Emergency medicine billing for ED E/M and critical care',
    lede: 'ED claims fail when the professional level does not match the MDM, or when critical care time is missing. We code 99281-99285, 99291, and procedures from the ED note, separate from the facility claim.',
    intro: [
      'Emergency medicine billing is a professional claim. The facility has its own levels. 99285 and critical care need documented MDM or time. Procedures in the ED often need modifier 25 on the E/M. Downcoding a night of trauma to 99283 because the template was short is a revenue leak. Upcoding without MDM is an audit.',
      'We code from the ED note: problems, data, risk, procedures, and critical care minutes. We do not copy the facility level onto the professional claim.',
    ],
    focuses: [
      { t: 'ED E/M levels', d: '99281-99285 from MDM, not from the facility charge.' },
      { t: 'Critical care', d: '99291 and 99292 only with bedside minutes in the note.' },
      { t: 'Procedures', d: 'Lacerations, I&D, and ultrasound billed with 25 on the E/M when both are supported.' },
    ],
    codes: [
      { t: '99283-99285', d: 'ED visit levels matched to documented MDM.' },
      { t: '99291 / 99292', d: 'Critical care by bedside time.' },
      { t: '12001-13160', d: 'Repairs sized and sited from the procedure note.' },
    ],
    denials: [
      { t: 'Level mismatch', d: '99285 without high MDM or a threatened life or function.' },
      { t: 'No CC time', d: 'Critical care billed without minutes.' },
      { t: 'Included procedure', d: 'Simple procedure billed without a separately identifiable E/M.' },
    ],
    faqs: [
      {
        q: 'Do you bill professional ED claims separately from the hospital facility claim?',
        a: 'Yes. We code the physician or QHP professional claim from the ED note. Facility levels are not copied onto that claim.',
      },
      {
        q: 'When do you bill critical care in the ED?',
        a: 'When the note documents high-acuity care and bedside time that meets 99291. A high E/M without time is not automatically critical care.',
      },
      {
        q: 'Is emergency medicine billing HIPAA compliant?',
        a: 'Yes. ED notes used for coding stay in the billing workspace.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'credentialing'],
  },
  {
    name: 'Anesthesiology',
    short: 'Anesthesia',
    slug: 'anesthesiology',
    category: 'Hospital & Diagnostics',
    seoTitle: 'Anesthesia Billing Services | Time Units | DevMedSynx',
    seoDescription:
      'Anesthesia billing for base units, time units, and modifiers. ASA codes, medical direction, and CRNA split reviewed from the anesthesia record.',
    h1: 'Anesthesia billing from base units, time, and direction',
    lede: 'Anesthesia claims fail when time is rounded wrong, when medical direction is claimed without the seven steps, or when the ASA code does not match the case. We code from the anesthesia record.',
    intro: [
      'Anesthesiology billing is units. Base units come from the ASA code. Time units come from start and stop. Physical status, emergency, and field avoidance add more. Medical direction (QK, QY) versus personally performed (AA) versus CRNA (QZ, QX) has to match who was in the room. Rounding time in the group’s favor is an audit classic.',
      'We take times from the record, apply the conversion factor the contract uses, and set modifiers from the staffing model that day.',
    ],
    focuses: [
      { t: 'Time units', d: 'Start and stop from the record, rounded by the payer’s increment.' },
      { t: 'Direction', d: 'AA, QK, QY, QX, QZ matched to who performed and who directed.' },
      { t: 'ASA mapping', d: 'Procedure on the record mapped to the correct anesthesia code.' },
    ],
    codes: [
      { t: '00100-01999', d: 'ASA codes from the surgical procedure actually anesthetized.' },
      { t: 'Modifiers AA-QZ', d: 'Performance and direction from the staffing assignment.' },
      { t: 'P1-P6 / 99140', d: 'Physical status and emergency when documented.' },
    ],
    denials: [
      { t: 'Time inflate', d: 'Units do not match the recorded start and stop.' },
      { t: 'Direction fail', d: 'QK billed when the seven medical-direction steps were not met.' },
      { t: 'Wrong ASA', d: 'Anesthesia code does not match the operation on the record.' },
    ],
    faqs: [
      {
        q: 'How do you calculate anesthesia time units?',
        a: 'From the documented start and stop on the anesthesia record, using the payer’s rounding increment. We do not pad time from the surgical case card.',
      },
      {
        q: 'Do you bill medical direction and CRNA services?',
        a: 'Yes. Modifiers follow who performed the case and whether direction requirements were met that day.',
      },
      {
        q: 'Is anesthesia billing HIPAA compliant?',
        a: 'Yes. Anesthesia records stay in the billing workspace with limited access.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'payment-posting'],
  },
  {
    name: 'Radiology',
    short: 'Radiology',
    slug: 'radiology',
    category: 'Hospital & Diagnostics',
    seoTitle: 'Radiology Billing Services | Pro and Tech | DevMedSynx',
    seoDescription:
      'Radiology billing for X-ray, CT, MRI, and ultrasound. 26 and TC components, contrast, and laterality coded from the report.',
    h1: 'Radiology billing that splits professional and technical the right way',
    lede: 'Radiology claims fail when a group bills global for a hospital read, or when contrast and laterality are missing. We code from the report and bill 26, TC, or global from who owned the work.',
    intro: [
      'Radiology billing is a component decision. Professional interpretation is 26. Technical is TC. Global is both. Contrast, 3D, and limited versus complete studies change the CPT. Laterality matters on extremities and breasts. A standing global on hospital cases is a recoup. Incomplete reports should not go out as complete exams.',
      'We set the component from the contract and the site, pair the indication to LCD, and hold reports that are not signed.',
    ],
    focuses: [
      { t: '26 / TC / global', d: 'Billed from who did the read and who owns the equipment.' },
      { t: 'Contrast and complete', d: 'With or without contrast, limited versus complete, from the report.' },
      { t: 'Laterality', d: 'Extremity and breast studies sided from the order and the report.' },
    ],
    codes: [
      { t: '71046 / 74177', d: 'Chest and abdomen CT with the contrast pattern documented.' },
      { t: '70553 / 72148', d: 'MRI brain and spine from the protocol actually performed.' },
      { t: '76856 / 76700', d: 'Ultrasound complete versus limited from the elements listed.' },
    ],
    denials: [
      { t: 'Wrong component', d: 'Global billed on a hospital professional-only read.' },
      { t: 'Contrast mismatch', d: 'With-contrast code when the report says without.' },
      { t: 'Unsigned report', d: 'Claim dropped before the interpretation was signed.' },
    ],
    faqs: [
      {
        q: 'When do you bill radiology as professional only?',
        a: 'When the practice interprets a study performed with hospital or another entity’s equipment. That is modifier 26. We do not bill global on those cases.',
      },
      {
        q: 'Do you hold claims until the radiology report is signed?',
        a: 'Yes, for professional claims. An unsigned interpretation is not a billable read.',
      },
      {
        q: 'Is radiology billing HIPAA compliant?',
        a: 'Yes. Reports and images used for coding stay in the billing workspace.',
      },
    ],
    relatedServices: ['medical-coding', 'medical-billing', 'credentialing'],
  },
];

export const categoryOrder = [
  'Primary Care',
  'Surgical',
  'Medical Specialties',
  "Women's Health",
  'Behavioral Health',
  'Hospital & Diagnostics',
];

export const specialtyGroups = categoryOrder.map((category) => ({
  category,
  items: specialties.filter((item) => item.category === category),
}));

export const featuredSpecialtySlugs = [
  'cardiology',
  'orthopedics',
  'pediatrics',
  'dermatology',
  'radiology',
  'mental-health-counseling',
];

export const featuredSpecialties = featuredSpecialtySlugs.map((slug) =>
  specialties.find((item) => item.slug === slug)
);

export function getSpecialty(slug) {
  return specialties.find((item) => item.slug === slug);
}

export function specialtiesInCategory(category) {
  return specialties.filter((item) => item.category === category);
}

export function adjacentSpecialties(slug) {
  const i = specialties.findIndex((item) => item.slug === slug);
  if (i < 0) return { prev: null, next: null };
  return {
    prev: i > 0 ? specialties[i - 1] : null,
    next: i < specialties.length - 1 ? specialties[i + 1] : null,
  };
}
