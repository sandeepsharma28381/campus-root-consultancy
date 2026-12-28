export interface ServiceItem {
  slug: string;
  title: string;
  summary: string;
  details: string[];
  icon:
    | "graduation-cap"
    | "compass"
    | "building"
    | "book-open"
    | "file-check"
    | "award"
    | "laptop";
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    slug: "admission-guidance",
    title: "Admission Guidance",
    summary:
      "Clear, step-by-step support to help you understand institutional admission timelines, criteria, and procedures.",
    details: [
      "Overview of admission timelines and application stages",
      "Clarification of institution-published eligibility requirements",
      "Guidance on preparing before submitting your application directly",
    ],
    icon: "graduation-cap",
  },
  {
    slug: "career-counselling",
    title: "Career Counselling",
    summary:
      "One-on-one discussions helping students and parents align academic choices with personal strengths and long-term goals.",
    details: [
      "Stream selection support after Class 10 and Class 12",
      "Discussion of interests, aptitude, and study preferences",
      "Calm, structured conversations involving parents or guardians where appropriate",
    ],
    icon: "compass",
  },
  {
    slug: "university-college-selection",
    title: "University & College Selection",
    summary:
      "Objective help comparing institutions by recognition status, course curriculum, study mode, location, and verified facts.",
    details: [
      "Checking official regulatory and recognition information",
      "Comparing regular, online, and distance-learning options",
      "Shortlisting institutions based on student priorities and budget",
    ],
    icon: "building",
  },
  {
    slug: "course-selection-guidance",
    title: "Course Selection Guidance",
    summary:
      "Structured exploration across undergraduate, postgraduate, diploma, and professional programmes.",
    details: [
      "Understanding core subjects and specialisation areas",
      "Comparing degree pathways across streams",
      "Reviewing typical academic progression options",
    ],
    icon: "book-open",
  },
  {
    slug: "application-documentation-assistance",
    title: "Application & Documentation Assistance",
    summary:
      "Practical checklists and review support so applications are complete, accurate, and submitted on time.",
    details: [
      "Checklist of commonly requested academic and identity documents",
      "Help organising scanned copies and application details",
      "Reminders to keep track of official institution submission windows",
    ],
    icon: "file-check",
  },
  {
    slug: "scholarship-information-guidance",
    title: "Scholarship Information & Guidance",
    summary:
      "Information on where to find official government and institutional scholarships and how to read eligibility rules.",
    details: [
      "Guidance on checking official scholarship portals",
      "Understanding published eligibility conditions and deadlines",
      "Reminder: scholarship awards rest solely with the awarding bodies",
    ],
    icon: "award",
  },
  {
    slug: "online-distance-education-guidance",
    title: "Online & Distance Education Guidance",
    summary:
      "Balanced guidance for working learners and remote students comparing flexible online and distance-learning formats.",
    details: [
      "Explaining differences between regular, online, and distance modes",
      "Checking official approval status of flexible programmes",
      "Evaluating learning schedule, exams, and support requirements",
    ],
    icon: "laptop",
  },
];

export const CORE_VALUES = [
  {
    title: "Integrity",
    description:
      "Honest guidance grounded in verified facts — never making false promises or exaggerated claims.",
  },
  {
    title: "Transparency",
    description:
      "Clear communication about processes, eligibility, fees (only when verified), and our advisory role.",
  },
  {
    title: "Student First",
    description:
      "Every recommendation centres on the student's academic readiness, interests, and long-term wellbeing.",
  },
  {
    title: "Professionalism",
    description:
      "Respectful, timely, and well-structured support for both students and families.",
  },
  {
    title: "Equal Opportunity",
    description:
      "Accessible online and offline counselling supporting learners from all backgrounds across India.",
  },
  {
    title: "Growth",
    description:
      "Encouraging informed learning choices that help students educate, grow, and flourish at their own pace.",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Personalised Guidance",
    description:
      "Every student has a distinct academic background, interest set, and pace. Our sessions focus on your individual profile rather than one-size-fits-all suggestions.",
  },
  {
    title: "Transparent Process",
    description:
      "We clearly explain eligibility norms, application steps, and verified institutional facts. We never guarantee admissions, scholarships, or jobs.",
  },
  {
    title: "Online & Offline Support",
    description:
      "Meet us in person in Shastripuram, Agra, or connect online from anywhere in India through phone, video, or WhatsApp counselling.",
  },
] as const;

export const OUR_APPROACH = [
  {
    step: "01",
    title: "Understand",
    description:
      "Listen carefully to the student's qualification, interests, preferred study mode, location, and family priorities.",
  },
  {
    step: "02",
    title: "Guide",
    description:
      "Explore suitable streams, courses, and official criteria together so options feel clear and manageable.",
  },
  {
    step: "03",
    title: "Connect",
    description:
      "Help shortlist verified institutions and prepare organised documentation for direct institutional applications.",
  },
  {
    step: "04",
    title: "Grow",
    description:
      "Follow through with timely reminders and clarity as the student transitions into their next academic chapter.",
  },
] as const;

export interface StaticCourseCategory {
  slug: string;
  name: string;
  description: string;
  displayOrder: number;
}

export interface StaticCourse {
  slug: string;
  categorySlug: string;
  name: string;
  shortCode: string;
  overview: string;
  duration: string;
  eligibility: string;
  admissionProcess: string;
  studyModes: string[];
  feesDisplay: string | null;
  feesVerified: boolean;
  isVerified: boolean;
  feesLastVerifiedAt: string | null;
}

export const COURSE_CATEGORIES: StaticCourseCategory[] = [
  {
    slug: "ug",
    name: "Undergraduate (UG)",
    description: "Bachelor-level degree programmes after Class 12.",
    displayOrder: 1,
  },
  {
    slug: "pg",
    name: "Postgraduate (PG)",
    description: "Master-level degree programmes after graduation.",
    displayOrder: 2,
  },
  {
    slug: "diploma",
    name: "Diploma Programmes",
    description: "Focused diploma pathways for skill-building and academic progression.",
    displayOrder: 3,
  },
  {
    slug: "professional",
    name: "Professional Courses",
    description: "Career-oriented professional qualifications across regulated and applied fields.",
    displayOrder: 4,
  },
  {
    slug: "online-distance",
    name: "Online & Distance Learning",
    description: "Flexible study pathways for remote learners and working students.",
    displayOrder: 5,
  },
];

const DEFAULT_PROCESS =
  "Discuss your goals with a counsellor → Verify exact eligibility and recognition with the chosen institution → Prepare required academic and ID documents → Submit your application directly to the institution.";

export const STATIC_COURSES: StaticCourse[] = [
  {
    slug: "ba",
    categorySlug: "ug",
    name: "Bachelor of Arts (BA)",
    shortCode: "BA",
    overview:
      "Foundational undergraduate degree covering humanities, languages, and social sciences. Exact subjects and specialisations vary by institution.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "bba",
    categorySlug: "ug",
    name: "Bachelor of Business Administration (BBA)",
    shortCode: "BBA",
    overview:
      "Undergraduate management programme introducing business fundamentals, finance, marketing, and organisational studies.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "bca",
    categorySlug: "ug",
    name: "Bachelor of Computer Applications (BCA)",
    shortCode: "BCA",
    overview:
      "Undergraduate computing degree focused on programming, databases, web technologies, and software fundamentals.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "bcom",
    categorySlug: "ug",
    name: "Bachelor of Commerce (B.Com)",
    shortCode: "B.Com",
    overview:
      "Undergraduate commerce degree covering accounting, taxation, economics, and business law.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "bsc",
    categorySlug: "ug",
    name: "Bachelor of Science (B.Sc)",
    shortCode: "B.Sc",
    overview:
      "Undergraduate science programme available across pure and applied science streams depending on the institution.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "btech",
    categorySlug: "ug",
    name: "Bachelor of Technology (B.Tech)",
    shortCode: "B.Tech",
    overview:
      "Undergraduate engineering and technology degree across branches offered by recognised institutions.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "bed",
    categorySlug: "ug",
    name: "Bachelor of Education (B.Ed)",
    shortCode: "B.Ed",
    overview:
      "Professional degree for aspiring educators. Exact eligibility, duration, and regulatory norms must be confirmed directly with the institution.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "ma",
    categorySlug: "pg",
    name: "Master of Arts (MA)",
    shortCode: "MA",
    overview:
      "Postgraduate degree enabling deeper study in humanities, languages, and social science disciplines.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "mba",
    categorySlug: "pg",
    name: "Master of Business Administration (MBA)",
    shortCode: "MBA",
    overview:
      "Postgraduate management degree focused on leadership, strategy, operations, finance, and marketing.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "mca",
    categorySlug: "pg",
    name: "Master of Computer Applications (MCA)",
    shortCode: "MCA",
    overview:
      "Postgraduate computing programme covering advanced software development, systems, and IT management.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "mcom",
    categorySlug: "pg",
    name: "Master of Commerce (M.Com)",
    shortCode: "M.Com",
    overview:
      "Postgraduate commerce programme deepening knowledge of accounting, finance, economics, and business analysis.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "msc",
    categorySlug: "pg",
    name: "Master of Science (M.Sc)",
    shortCode: "M.Sc",
    overview:
      "Postgraduate science programme offering specialisation in selected scientific disciplines.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "mtech",
    categorySlug: "pg",
    name: "Master of Technology (M.Tech)",
    shortCode: "M.Tech",
    overview:
      "Postgraduate engineering programme for advanced technical specialisation and research.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "diploma-programmes",
    categorySlug: "diploma",
    name: "Diploma Programmes",
    shortCode: "Diploma",
    overview:
      "Diploma pathways span technical, management, computer, and applied subjects. Specific options depend on verified institutions added by our team.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "professional-courses",
    categorySlug: "professional",
    name: "Professional Courses",
    shortCode: "Professional",
    overview:
      "Structured guidance on exploring professional and career-focused qualifications. Always confirm regulatory approval and eligibility with the respective authority or institution.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Regular", "Online"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
  {
    slug: "online-and-distance-learning",
    categorySlug: "online-distance",
    name: "Online & Distance Learning",
    shortCode: "Online / ODL",
    overview:
      "Flexible degree and diploma formats designed for learners balancing work, geography, or other commitments. Programme approvals and exam formats must be verified directly with the university.",
    duration: "To be confirmed with institution",
    eligibility: "To be confirmed with institution",
    admissionProcess: DEFAULT_PROCESS,
    studyModes: ["Online", "Distance"],
    feesDisplay: null,
    feesVerified: false,
    isVerified: false,
    feesLastVerifiedAt: null,
  },
];

export const ALL_COURSE_INTEREST_OPTIONS = [
  "BA",
  "BBA",
  "BCA",
  "B.Com",
  "B.Sc",
  "B.Tech",
  "B.Ed",
  "MA",
  "MBA",
  "MCA",
  "M.Com",
  "M.Sc",
  "M.Tech",
  "Diploma Programme",
  "Professional Course",
  "Online & Distance Learning",
  "Not Sure Yet — Need Guidance",
] as const;

export const DRAFT_ARTICLE_TOPICS = [
  "Best courses after Class 12 Commerce",
  "Career options after BBA",
  "MBA admission guide",
  "How to choose a university",
  "Online vs distance education",
  "Scholarship guidance",
] as const;
