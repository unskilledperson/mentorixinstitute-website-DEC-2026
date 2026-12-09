export interface FlagshipProgram {
  title: string;
  description: string;
}

export interface Division {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  focus: string;
  headline: string;
  summary: string;
  audience: string;
  highlights: string[];
  flagshipTitle: string;
  flagshipPrograms: FlagshipProgram[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export interface AdvantagePillar {
  title: string;
  description: string;
}

export interface Principle {
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: "Mentorix Institute",
  brochureDomain: "www.mentorixinstitute.com",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.mentorixinstitute.com",
  tagline: "Where Potential Meets Purpose",
  heroBadge: "Six Core Services of Excellence",
  heroHeadline: "Your Global Education Partner",
  heroSubheading:
    "Education | Professional Training | Academic Consulting | Study Abroad",
  heroIntro:
    "Mentorix Institute is a Dubai-based institution serving students, working professionals and organisations with international ambitions. Six specialist services guide learners from school-level academics to global careers, all within one trusted institution.",
  established: "2026",
  location: "Dubai, UAE",
  regionReach: "UAE, GCC & International",
  email: "info@mentorixinstitute.com",
  phone: "+971 50 435 2021",
  phoneHref: "tel:+971504352021",
  deliveryModes: ["In-Centre (Dubai)", "Live Online"],
  ctaPrimary: "Enquire Today",
} as const;

export const ABOUT_CONTENT = {
  subheading: "About Us",
  headline: "One Institution for Every Stage of Learning",
  lead: "Mentorix Institute is an education institute built for students, working professionals and organisations with global goals. Our six core services cover the full path from school-level academics to international careers: university admissions, credential attestation, language training, professional development, logistics training and school tuition.",
  reach:
    "Based in Dubai, a leading education and business hub, we work with learners from across the UAE, the wider GCC and beyond. Our team is multilingual, our facilities are modern, and our programmes are delivered both in-centre and online, so support remains accessible regardless of location or schedule.",
  whoWeAreHeadline: "Founded on a Simple Belief",
  whoWeAreParagraphs: [
    "Mentorix Institute was founded on the conviction that the right education, at the right time, with the right guidance, is one of the best investments a person can make.",
    "We are more than a training centre. We bring together a full range of educational services so that every learner can be supported at every stage of their journey.",
    "Our tutors, advisors and consultants combine experience across international education systems, regional regulations and industry training. The advice we give is practical, reliable and built around each client's own goals, academic background, timeline and budget.",
  ],
  quote: "Every learner deserves a guide, not just a provider.",
  visionMissionHeadline: "Purpose, Direction and Promise",
  vision:
    "To be a trusted education partner where every learner, whatever their background, nationality or stage of life, can find a clear and realistic path to success. We aspire to be known for honest guidance, professional quality and long-term support.",
  mission:
    "To help students, professionals and organisations achieve their goals through personal mentoring, accredited academic pathways and practical, skills-based training. We guide each individual from where they are today to where they want to be, with clear advice and genuine commitment.",
  commitment: "Personal mentorship. Accredited pathways. Lasting results.",
  principles: [
    {
      title: "Honest advice",
      description:
        "Guidance that is transparent, realistic and focused on the client's best interests.",
    },
    {
      title: "High standards",
      description:
        "Qualified professionals and carefully managed services.",
    },
    {
      title: "Responsibility for results",
      description:
        "We take ownership of the outcomes we help our clients reach.",
    },
  ] satisfies Principle[],
  closingHeadline: "A Partner for Every Stage of Your Education",
  closingParagraphs: [
    "Education is more than a service; it changes lives. Behind every application, certificate and course is a real goal: a student hoping to reach a good university, a professional seeking to progress, or a family investing in a better future. That purpose guides everything we do.",
    "Across our six core services, our aim is the same: to remove obstacles, show a clear path and stay with each learner from their first question to their final result.",
    "As education and work continue to change, we will continue to grow our expertise, build stronger partnerships and uphold our standards of honesty, quality and care. Wherever you are in your journey and wherever you wish to go, we would be glad to help you get there.",
  ],
  closingHighlight:
    "Your potential is our purpose. Let's build the way forward together.",
};

export const ADVANTAGE_PILLARS: AdvantagePillar[] = [
  {
    title: "One Institution. A Complete Journey.",
    description:
      "From school tuition to international university admission, professional certification and corporate training, all in one place and to one consistent standard.",
  },
  {
    title: "Personalised Roadmaps, Not Standard Plans.",
    description:
      "No ready-made templates: every plan is built around the client's goals, academic background, budget and timeline.",
  },
  {
    title: "Advisors Who Know the System from the Inside.",
    description:
      "Our admissions consultants have handled applications worldwide, our attestation specialists know what each authority requires, and our trainers still work in their industries.",
  },
  {
    title: "Global Perspective. Local Precision.",
    description:
      "Advice informed by international education standards, UAE regulations and the regional market.",
  },
  {
    title: "Outcomes Over Transactions.",
    description:
      "We measure our work by whether we made a real difference to a person's studies or career: a university place, a certificate, a language score or a step forward at work.",
  },
];

export const DIVISIONS: Division[] = [
  {
    number: "01",
    slug: "university-admissions-distance-education",
    title: "University Admissions & Distance Education",
    shortTitle: "University Admissions",
    focus: "Selecting, applying to and enrolling in the right university",
    headline: "Your Pathway to the Right University",
    summary:
      "Choosing a university, at home or abroad, is among the most significant decisions a student makes. Our University Admissions team manages the complete application journey, from shortlisting institutions and writing Statements of Purpose to scholarship applications and distance learning enrolment. Our advisors know the admission requirements of universities in the UAE, UK, USA, Canada, Australia and Europe, and guide working professionals towards accredited online degrees they can pursue alongside their careers.",
    audience: "Undergraduate, Postgraduate, Doctoral & Working Professionals",
    highlights: ["UAE", "UK", "USA", "Canada", "Australia", "Europe", "20+ Countries Online"],
    flagshipTitle: "Flagship Services",
    flagshipPrograms: [
      {
        title: "University Application Masterclass",
        description:
          "Shortlisting, SOP writing, interview preparation and final submission, from undergraduate to doctoral level.",
      },
      {
        title: "Distance Degree Enrolment Advisory",
        description:
          "Guidance on online bachelor's and master's programmes from recognised universities in more than 20 countries.",
      },
      {
        title: "Scholarship & Financial Aid Strategy",
        description:
          "Support in finding, applying for and securing scholarships, grants and financial aid.",
      },
    ],
    seoTitle: "University Admissions & Distance Education in Dubai | Mentorix Institute",
    seoDescription:
      "End-to-end university admissions consulting, SOP writing, scholarship strategy, and accredited distance degree guidance across UAE, UK, USA, Canada, Australia and Europe.",
    keywords: [
      "university admissions dubai",
      "distance education uae",
      "accredited online degrees dubai",
      "scholarship consulting uae",
      "sop writing dubai",
    ],
  },
  {
    number: "02",
    slug: "attestation-equivalency-services",
    title: "Attestation & Equivalency Services",
    shortTitle: "Attestation & Equivalency",
    focus: "Verification and recognition of academic and professional documents",
    headline: "Recognition for Your Credentials, Wherever You Go",
    summary:
      "Relocating, seeking employment abroad or studying overseas requires certificates to be recognised in other countries. Our Attestation & Equivalency team manages document verification, ministry attestation and degree equivalency through the UAE Ministry of Education, MOFA and the relevant embassies, so that foreign degrees are officially recognised in the UAE and the GCC. Every document is prepared accurately and in line with requirements.",
    audience: "Graduates, Skilled Professionals & Relocating Families",
    highlights: ["UAE MOE", "MOFA Attestation", "Embassy Legalisation", "GCC Recognition"],
    flagshipTitle: "Flagship Services",
    flagshipPrograms: [
      {
        title: "Document Attestation & MOFA Processing",
        description:
          "Full handling of attestation for certificates, transcripts and professional documents, including embassy legalisation.",
      },
      {
        title: "Degree Equivalency Application Programme",
        description:
          "Advice and submission support for UAE Ministry of Education equivalency, required for professional licensing and public sector roles.",
      },
      {
        title: "Credential Verification Consultancy",
        description:
          "Verification of academic and professional documents to UAE, GCC and international standards.",
      },
    ],
    seoTitle: "MOFA Attestation & UAE Degree Equivalency Services | Mentorix Institute",
    seoDescription:
      "Accurate document verification, embassy legalisation, MOFA attestation, and UAE Ministry of Education degree equivalency support in Dubai and the GCC.",
    keywords: [
      "mofa attestation dubai",
      "uae moe degree equivalency",
      "certificate attestation dubai",
      "credential verification uae",
    ],
  },
  {
    number: "03",
    slug: "language-training-study-abroad",
    title: "Language Training & Study Abroad",
    shortTitle: "Language & Study Abroad",
    focus: "Language proficiency and complete overseas study support",
    headline: "Language Proficiency for Global Opportunity",
    summary:
      "Our Language Training team delivers structured courses that prepare learners for examinations and for confident communication, led by qualified language professionals who combine proven teaching methods with personal coaching. Intensive and weekend courses are offered in English (IELTS, TOEFL, PTE, OET), Arabic, French, German and Spanish. Our Study Abroad service extends this to university selection, visa paperwork, pre-departure briefings and support after arrival in the UK, Canada, Australia, Europe and the USA.",
    audience: "Exam Candidates, Global Learners & International Students",
    highlights: ["IELTS / TOEFL / PTE / OET", "Arabic", "French (DELF)", "German (Goethe)", "Spanish"],
    flagshipTitle: "Flagship Courses",
    flagshipPrograms: [
      {
        title: "IELTS & TOEFL Intensive Preparation",
        description:
          "All four skills, with weekly mock tests and personal tutor feedback.",
      },
      {
        title: "French, German & Arabic Proficiency Courses",
        description:
          "Beginner to advanced, aligned to DELF, Goethe and other recognised frameworks.",
      },
      {
        title: "Study Abroad Complete Programme",
        description:
          "Country selection, university applications, student visa processing, pre-departure briefing and accommodation assistance.",
      },
    ],
    seoTitle: "IELTS, Language Training & Study Abroad Consultants Dubai | Mentorix Institute",
    seoDescription:
      "Intensive IELTS, TOEFL, PTE, OET, Arabic, French, German and Spanish courses plus complete study abroad visa and university support in Dubai.",
    keywords: [
      "ielts preparation dubai",
      "toefl pte oet dubai",
      "study abroad consultants dubai",
      "language institute dubai",
      "german french arabic classes dubai",
    ],
  },
  {
    number: "04",
    slug: "professional-corporate-courses",
    title: "Professional & Corporate Courses",
    shortTitle: "Professional & Corporate",
    focus: "Practical skills for individuals and organisations",
    headline: "Practical Skills for Modern Careers",
    summary:
      "The world of work changes quickly, and those who keep learning stay ahead. Our courses cover the skills employers value most across business, administration, technology and leadership, and are designed to be applied at work immediately. We serve individuals changing careers and organisations training their teams; corporate training can be arranged on-site, online or in a blended format, based on international standards.",
    audience: "Career Switchers, Business Teams & Corporate Leaders",
    highlights: ["On-Site", "Online", "Blended Corporate Training", "AI & Digital Skills"],
    flagshipTitle: "Flagship Courses",
    flagshipPrograms: [
      {
        title: "Office Administration & Secretarial Skills",
        description:
          "Office management, business correspondence, record keeping, scheduling and everyday office software.",
      },
      {
        title: "Front Desk & Reception Professional Skills",
        description:
          "Front-desk operations, telephone and email etiquette, visitor reception and customer service.",
      },
      {
        title: "Digital Marketing & AI Tools Mastery",
        description:
          "SEO, paid advertising, content and everyday AI tools, for marketers, business owners and managers.",
      },
      {
        title: "Corporate Leadership & Management Development",
        description:
          "Planning, team management, performance and clear communication, for mid-level to senior staff.",
      },
    ],
    seoTitle: "Professional & Corporate Training Courses in Dubai | Mentorix Institute",
    seoDescription:
      "Practical courses in Digital Marketing & AI Tools, Office Administration, Reception Skills, and Corporate Leadership delivered on-site, online, or blended in Dubai.",
    keywords: [
      "corporate training dubai",
      "digital marketing ai course dubai",
      "office administration training uae",
      "leadership development dubai",
    ],
  },
  {
    number: "05",
    slug: "logistics-supply-chain-training",
    title: "Logistics & Supply Chain Training",
    shortTitle: "Logistics & Supply Chain",
    focus: "Industry-focused training for a fast-growing sector",
    headline: "Expertise for a Fast-Growing Global Industry",
    summary:
      "Logistics and supply chain is one of the fastest-growing fields in the world, and the UAE is a major hub for trade, freight and distribution. Our training gives newcomers and experienced professionals the planning, operational and analytical skills the industry requires, from foundational freight and customs work to supply chain strategy, inventory control and procurement. Courses are designed with recognised certifications such as CILT, APICS and CSCMP in mind, and draw on practical examples from logistics operations in the UAE and the GCC.",
    audience: "Logistics Newcomers, Freight Coordinators & Supply Chain Managers",
    highlights: ["CILT", "APICS", "CSCMP", "UAE Customs & Incoterms"],
    flagshipTitle: "Flagship Courses",
    flagshipPrograms: [
      {
        title: "Supply Chain Management Professional Certification",
        description:
          "Procurement, warehousing, demand planning and last-mile delivery, in line with APICS standards.",
      },
      {
        title: "Freight Forwarding & Customs Clearance",
        description:
          "International freight documentation, Incoterms, customs regulations and UAE import and export procedures.",
      },
      {
        title: "Procurement & Inventory Optimisation Programme",
        description:
          "Procurement, vendor management, inventory control and cost reduction, for supply chain analysts and operations managers.",
      },
    ],
    seoTitle: "Logistics & Supply Chain Training in Dubai (APICS, CILT, CSCMP) | Mentorix Institute",
    seoDescription:
      "Industry-focused UAE & GCC training in supply chain management, freight forwarding, customs clearance, Incoterms, and procurement aligned with APICS, CILT and CSCMP.",
    keywords: [
      "logistics training dubai",
      "supply chain course uae",
      "freight forwarding customs clearance dubai",
      "apics cilt cscmp dubai",
    ],
  },
  {
    number: "06",
    slug: "school-tuition-support",
    title: "School Tuition Support (Grades 7–12)",
    shortTitle: "School Tuition (7–12)",
    focus: "Subject mastery, exam readiness and academic confidence",
    headline: "Confident Learners, Stronger Results",
    summary:
      "Our School Tuition Support service offers personal tutoring for students in Grades 7 to 12 across the British, American, CBSE, ICSE and IB curricula. Subject specialists help each student improve not only their grades but also their confidence, building critical thinking, exam technique, time management and study habits. Tuition is available one-to-one, in small groups or as intensive exam preparation, in-centre and online, and connects directly with our University Admissions team for students aiming for higher education.",
    audience: "Grades 7–12 Students Across Dubai & GCC",
    highlights: ["British (IGCSE / A-Level)", "IB Diploma", "American", "CBSE", "ICSE"],
    flagshipTitle: "Flagship Courses",
    flagshipPrograms: [
      {
        title: "Core Subject Intensive Tutoring (Maths, Science, English)",
        description:
          "Personal tutoring for Grades 7 to 12, with weekly progress tracking and parent updates.",
      },
      {
        title: "IGCSE & A-Level Exam Preparation Programme",
        description:
          "Topic-by-topic learning, past paper practice and tutor-led revision for British curriculum students.",
      },
      {
        title: "IB Diploma Support & Extended Essay Coaching",
        description:
          "Support in Theory of Knowledge, Internal Assessments and the Extended Essay.",
      },
    ],
    seoTitle: "School Tuition Support Grades 7–12 in Dubai (IB, IGCSE, CBSE) | Mentorix Institute",
    seoDescription:
      "1-to-1 and small-group tutoring for Grades 7–12 across British (IGCSE/A-Level), IB Diploma, American, CBSE, and ICSE curricula in Dubai and online.",
    keywords: [
      "school tuition dubai grades 7 to 12",
      "igcse a-level tutoring dubai",
      "ib diploma extended essay coaching dubai",
      "cbse icse tutor dubai",
    ],
  },
];

export type ServiceFilterKey = "all" | "academic" | "global" | "career";

export const SERVICE_FILTERS: {
  key: ServiceFilterKey;
  label: string;
  slugs?: string[];
}[] = [
  { key: "all", label: "All Six Services" },
  {
    key: "academic",
    label: "School & University",
    slugs: [
      "school-tuition-support",
      "university-admissions-distance-education",
    ],
  },
  {
    key: "global",
    label: "Languages & Attestation",
    slugs: [
      "language-training-study-abroad",
      "attestation-equivalency-services",
    ],
  },
  {
    key: "career",
    label: "Corporate & Logistics",
    slugs: [
      "professional-corporate-courses",
      "logistics-supply-chain-training",
    ],
  },
];

export function getDivisionBySlug(slug: string): Division | undefined {
  return DIVISIONS.find((d) => d.slug === slug);
}
