import type {
  AdditionalWorkItem,
  CredentialItem,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
} from "@/types/portfolio";

export const PROFILE = {
  fullName: "Usman Usman Abubakar",
  shortName: "Usman Abubakar",
  title: "Full-Stack Software Engineer",
  specialty: "Applied AI & IoT Systems",
  location: "Perlis, Malaysia",
  availability: "Open to full-time Software Engineering, Full-Stack & Applied AI roles (on-site or remote)",
  email: "Usmanalyt@gmail.com",
  phone: "+60 10-580 0057",
  linkedinUrl: "https://linkedin.com/in/usmanalyt",
  linkedinHandle: "linkedin.com/in/usmanalyt",
  githubUrl: "https://github.com/usmanalyt",
  githubHandle: "github.com/usmanalyt",
  siteUrl: "https://usmanalyt.dev",
  about:
    "Software Engineer specialising in full-stack TypeScript, Java, and Python development, applied AI systems, and IoT architecture. Experienced in shipping production web and mobile applications, hardening REST APIs, and operating enterprise IT and healthcare information systems for 100+ users.",
  aboutSecondary:
    "I combine hands-on engineering delivery across product teams and independent client engagements with practical foundations in security, networking, and technical leadership.",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
] as const;

export const TYPED_ROLES = [
  "Full-Stack Software Engineer",
  "Applied AI Developer",
  "IoT Systems Builder",
  "TypeScript & Java Engineer",
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "lab-allocation-engine",
    name: "Lab Allocation Engine (Lab-Slot)",
    category: "Full-Stack",
    period: "2025 – 2026",
    context: "Full-Stack Monorepo · 24 production deployments",
    summary:
      "Full-stack TypeScript monorepo (95% TypeScript) for laboratory slot and resource allocation, combining a React 19 interface with automated scheduling and a hardened PostgreSQL/Prisma backend.",
    highlights: [
      "Architected a full-stack TypeScript monorepo pairing a React 19 / Vite interface (Recharts visualisations, Framer Motion) with automated Node-cron scheduling.",
      "Hardened the Express.js and PostgreSQL/Prisma backend with JWT and bcrypt authentication, Zod runtime schema validation, Helmet security headers, Express Rate Limit, HPP, and CORS across 24 production deployments.",
    ],
    tech: [
      "TypeScript",
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Zod",
    ],
    githubUrl: "https://github.com/usmanalyt/lab-allocation-engine",
    liveUrl: "https://studentbokingui.vercel.app/",
  },
  {
    id: "find-my-device",
    name: "Find My Device: Real-Time Geolocation Platform",
    category: "Mobile & IoT",
    period: "Jan 2026 – Present",
    context: "Cross-Platform Mobile & Geospatial Dashboard",
    summary:
      "Real-time GPS telemetry mobile application and live geospatial tracking dashboard built for scalable IoT device monitoring.",
    highlights: [
      "Built a cross-platform React Native / Expo mobile client streaming real-time GPS telemetry to a Node.js API protected by JWT authentication and encrypted endpoints.",
      "Developed a Leaflet.js geospatial dashboard with live custom markers and historical location playback designed for IoT device tracking.",
    ],
    tech: ["React Native", "Expo", "Node.js", "Leaflet.js", "MongoDB", "JWT"],
  },
  {
    id: "ai-study-assistant",
    name: "AI Study & Productivity Assistant",
    category: "Applied AI",
    period: "2026 – Present",
    context: "Document-Aware AI Application",
    summary:
      "Document-aware AI assistant supporting file uploads, automated note summarisation, contextual Q&A, and multi-session workflows.",
    highlights: [
      "Engineered a document-aware AI assistant using LangChain and the OpenAI API supporting file uploads, automated note summarisation, contextual Q&A, and multi-session management in Streamlit.",
    ],
    tech: ["Python", "LangChain", "OpenAI API", "Streamlit"],
  },
  {
    id: "ai-roadmap",
    name: "AI Roadmap: Autonomous Academic & Career Advisor",
    category: "Applied AI",
    period: "2025 – 2026",
    context: "Full-Stack Applied AI · Team Lead (4 Developers)",
    summary:
      "AI-driven advisory platform assessing user skills to generate personalised course pathways, career roadmaps, and real-time interview guidance.",
    highlights: [
      "Co-led a 4-developer engineering team delivering an AI platform that assesses user skills to generate personalised course pathways, career roadmaps, and real-time interview guidance.",
      "Owned sprint planning, resource allocation, and risk management from architecture through delivery.",
    ],
    tech: ["Full-Stack", "Applied AI", "System Architecture", "Agile Delivery"],
    githubUrl: "https://github.com/Abdulbk2/AI-Roadmap",
    liveUrl: "https://ai-roadmap-opal.vercel.app/",
    badge: "Team Lead",
  },
  {
    id: "weather-information-app",
    name: "Weather Information App",
    category: "Desktop & Systems",
    period: "2025",
    context: "Java Desktop GUI",
    summary:
      "Zero-dependency Java Swing desktop application delivering live weather metrics and 15-hour forecasts via multithreaded background execution.",
    highlights: [
      "Engineered a zero-dependency Java Swing desktop application using multithreaded SwingWorker execution and a custom regex-based JSON parser for live weather metrics and 15-hour forecasts (3-hour intervals).",
      "Implemented Metric/Imperial unit conversion, timestamped search history (LocalDateTime), dynamic time-of-day backgrounds, and resilient network/input error handling.",
    ],
    tech: [
      "Java (JDK 8+)",
      "Java Swing",
      "SwingWorker",
      "HttpURLConnection",
      "OpenWeatherMap API",
    ],
    githubUrl: "https://github.com/usmanalyt/Wheather-App",
  },
  {
    id: "cia-helpdesk-system",
    name: "CIA Helpdesk System",
    category: "Full-Stack",
    period: "2024 – 2025",
    context: "Team Project (6 Members) · UniSIRAJ",
    summary:
      "Multi-user helpdesk management system built with a 6-member team at the Faculty of Muamalat, Management & Technology, UniSIRAJ.",
    highlights: [
      "Co-engineered a multi-user helpdesk management system awarded Gold in Category B at the UniSID International Innovation, Invention and Design competition.",
    ],
    tech: ["Multi-User Web System", "Helpdesk Workflows", "Team Engineering"],
    badge: "Gold Award · UniSID",
  },
];

export const ADDITIONAL_WORK: AdditionalWorkItem[] = [
  {
    id: "safe-route",
    title: "Safe Route App Design",
    description:
      "UI/UX and system design repository for a safety-focused navigation application.",
    url: "https://github.com/usmanalyt/Safe-route-app-design",
    linkLabel: "github.com/usmanalyt/Safe-route-app-design",
  },
  {
    id: "cybersecurity-lab",
    title: "Cybersecurity & Ethical Hacking Lab (2024 – Present)",
    description:
      "Isolated Kali Linux virtual lab for OWASP Top 10 exploit simulations, network reconnaissance (Nmap, Burp Suite, Metasploit), and custom Snort IDS intrusion detection rules.",
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "bang-man-ltd",
    role: "Freelance Full-Stack Software Engineer",
    organization: "Independent / BANG MAN LTD (CAC-Registered)",
    period: "2024 – 2026",
    location: "Remote",
    highlights: [
      "Architected, built, and delivered end-to-end full-stack web platforms, cross-platform mobile applications, and AI-powered productivity tools for client and independent engagements under a CAC-registered business.",
      "Engineered structured backend APIs and MongoDB data models, including completing backend engineering deliverables through the Commonwealth Bank Software Engineering Virtual Experience Program (Forage).",
    ],
  },
  {
    id: "zidio-development",
    role: "Java Full Stack Developer Intern",
    organization: "Zidio Development",
    period: "Apr 2026 – Jul 2026",
    highlights: [
      "Engineered and integrated Java full-stack application features within a product-based development team, collaborating with senior engineers through code reviews and structured agile delivery cycles.",
    ],
  },
  {
    id: "codveda-technologies",
    role: "Machine Learning Intern",
    organization: "Codveda Technologies",
    period: "Apr 2026",
    highlights: [
      "Conducted exploratory data analysis, predictive model development, and algorithm optimisation to support applied machine learning workflows focused on measurable business outcomes.",
    ],
  },
  {
    id: "saiket-systems",
    role: "Software Developer Intern",
    organization: "Saiket Systems",
    period: "Mar 2026 – Apr 2026",
    highlights: [
      "Built and delivered assigned software modules during an intensive engineering sprint, maintaining clean coding standards and clear technical communication across assignments.",
    ],
  },
  {
    id: "unisiraj-it",
    role: "Apex IT Technician",
    organization: "Universiti Islam Antarabangsa Tuanku Syed Sirajuddin (UniSIRAJ)",
    period: "Sep 2023 – Dec 2025",
    location: "Perlis, Malaysia",
    highlights: [
      "Delivered tier-1 and tier-2 hardware, software, and network incident resolution across campus systems while administering Active Directory user provisioning, access controls, and Group Policy configurations.",
      "Managed university-wide antivirus deployment and endpoint security compliance cycles, configured devices and peripherals, and coordinated service agreements with external IT vendors.",
    ],
  },
  {
    id: "adsphcda",
    role: "IT Support Specialist",
    organization: "Adamawa State Primary Health Care Development Agency (ADSPHCDA)",
    period: "2022 – 2023",
    location: "Yola, Nigeria",
    highlights: [
      "Operated and maintained state-wide healthcare information systems tracking immunisation, maternal and child health, disease surveillance, and nutrition records.",
      "Deployed LAN infrastructure, routers, and Wi-Fi access points supporting connectivity for 100+ staff and health workers, alongside scheduled data backup policies and endpoint antivirus protection.",
      "Led digital literacy and data-entry training workshops for healthcare staff, improving field-data collection accuracy and turnaround speed.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: "Languages",
    items: ["TypeScript", "JavaScript (ES2023)", "Python 3", "Java", "C++", "Bash"],
  },
  {
    domain: "Frontend & Mobile",
    items: [
      "React.js (React 19)",
      "Next.js",
      "React Native",
      "Expo",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "Framer Motion",
      "HTML5",
      "CSS3",
    ],
  },
  {
    domain: "Backend & Databases",
    items: [
      "Node.js",
      "Express.js",
      "Java (Swing)",
      "REST APIs",
      "JWT & bcrypt",
      "Zod",
      "PostgreSQL",
      "Prisma ORM",
      "MongoDB (schema validation, indexing)",
    ],
  },
  {
    domain: "AI, Data & IoT",
    items: [
      "OpenAI API",
      "Google Gemini",
      "Claude AI",
      "Microsoft Copilot",
      "LangChain",
      "Streamlit",
      "Prompt Engineering",
      "Machine Learning",
      "IoT Sensor Integration",
      "MQTT",
      "Edge Computing",
    ],
  },
  {
    domain: "DevOps, Cloud & Security",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Linux (Ubuntu, Kali, Mint)",
      "CI/CD Basics",
      "API Security Hardening (Helmet, Rate Limiting, HPP, CORS)",
      "OWASP Top 10",
      "Snort IDS",
      "IaaS / PaaS / SaaS",
    ],
  },
  {
    domain: "Infrastructure & Systems",
    items: [
      "Active Directory",
      "Group Policy",
      "TCP/IP",
      "VLANs",
      "SDN",
      "DHCP",
      "DNS",
      "LAN/Wi-Fi Administration",
      "Endpoint Security",
    ],
  },
];

export const EDUCATION: EducationItem = {
  degree: "Bachelor of Information Technology (Internet of Things)",
  institution: "Universiti Islam Antarabangsa Tuanku Syed Sirajuddin (UniSIRAJ)",
  location: "Perlis, Malaysia",
  expectedGraduation: "Expected Graduation: 2027 | CGPA: 3.42",
};

export const LANGUAGES = {
  native: ["Hausa", "Fulfulde"],
  other: [
    { name: "English", level: "Fluent" },
    { name: "Bahasa Melayu", level: "Conversational" },
    { name: "Bahasa Indonesia", level: "Basic" },
  ],
} as const;

export const CREDENTIALS: CredentialItem[] = [
  {
    title: "Gold Award (Category B)",
    issuer: "UniSID International Innovation, Invention and Design Competition, UniSIRAJ",
    note: "CIA Helpdesk System",
  },
  {
    title: "Dean's List Award (2x)",
    issuer: "Faculty of Muamalat, Management and Technology (FMPT), UniSIRAJ",
    date: "2025 – 2026",
    note: "Semesters February 2025/2026 & September 2025/2026",
  },
  {
    title: "Anugerah Pelajar Prihatin dan Berbakti (Caring and Dedicated Student Award)",
    issuer: "Majlis Anugerah Dekan, FMPT, UniSIRAJ",
    date: "2025/2026",
  },
  {
    title: "Software Development Certificate",
    issuer: "3MTT Initiative, NITDA, Federal Government of Nigeria",
    date: "Sep 2026",
  },
  {
    title: "AI for Good Workshop Certificate",
    issuer: "AI Singapore, supported by Meta",
    date: "Jun 2026",
  },
  {
    title: "Commonwealth Bank Software Engineering Job Simulation",
    issuer: "Forage",
  },
  {
    title: "IoT Professional Workshop",
    issuer: "UUM Makerspace",
  },
  {
    title: "Academic & Intellectual EXCO",
    issuer: "Student Representative Council (MPP), UniSIRAJ",
    date: "2024 – 2025",
    note: "Elected representative leading academic excellence and intellectual development initiatives.",
  },
];

export const PRINT_RESUME = {
  fullName: "USMAN USMAN ABUBAKAR",
  subtitle: "Full-Stack Software Engineer | Applied AI & IoT Systems",
  contactLine:
    "Perlis, Malaysia | +60 10-580 0057 | Usmanalyt@gmail.com | linkedin.com/in/usmanalyt | github.com/usmanalyt",
  objective:
    "Results driven Bachelor of Information Technology (Internet of Things) undergraduate specialising in full-stack TypeScript, Java, and Python development, applied AI systems, and IoT architecture. Seeking a Software Engineering, Full-Stack, or Applied AI internship in Malaysia (available February – July 2027) to contribute production web, mobile, and API engineering skills.",
  education: {
    degree: "Bachelor of Information Technology (Internet of Things)",
    meta: "Expected Graduation: 2027 | CGPA: 3.42",
    institution:
      "Universiti Islam Antarabangsa Tuanku Syed Sirajuddin (UniSIRAJ) — Perlis, Malaysia",
  },
  technicalSkills: [
    {
      label: "Languages",
      value: "TypeScript, JavaScript (ES2023), Python 3, Java, C++, Bash",
    },
    {
      label: "Frontend & Mobile",
      value:
        "React.js (React 19), Next.js, React Native, Expo, Vite, Tailwind CSS, Recharts, Framer Motion, HTML5, CSS3",
    },
    {
      label: "Backend & Databases",
      value:
        "Node.js, Express.js, Java (Swing), REST APIs, JWT & bcrypt, Zod, PostgreSQL, Prisma ORM, MongoDB",
    },
    {
      label: "AI, Data & IoT",
      value:
        "OpenAI API, Google Gemini, Claude AI, LangChain, Streamlit, Machine Learning, IoT Sensor Integration, MQTT, Edge Computing",
    },
    {
      label: "DevOps & Security",
      value:
        "Git, GitHub, Docker, Linux (Ubuntu, Kali, Mint), CI/CD Basics, API Security Hardening (Helmet, Rate Limiting, CORS), OWASP Top 10, Snort IDS",
    },
    {
      label: "Languages Spoken",
      value:
        "English (Fluent), Bahasa Melayu, Bahasa Indonesia (Basic), Hausa (Native), Fulfulde (Native)",
    },
  ],
  relevantExperience: [
    {
      heading:
        "Freelance Full-Stack Software Engineer — Independent / BANG MAN LTD",
      period: "2024 – 2026 | Remote",
      bullets: [
        "Architected and delivered end-to-end full-stack web platforms, cross-platform mobile applications, and AI productivity tools for client engagements under a CAC-registered business.",
        "Engineered structured backend APIs and MongoDB data models, including backend deliverables for the Commonwealth Bank Software Engineering Virtual Experience (Forage).",
      ],
    },
    {
      heading: "Java Full Stack Developer Intern — Zidio Development",
      period: "Apr 2026 – Jul 2026",
      bullets: [
        "Engineered and integrated Java full-stack application features within a product-based team, participating in code reviews and structured agile delivery cycles.",
      ],
    },
    {
      heading:
        "Apex IT Technician — Universiti Islam Antarabangsa Tuanku Syed Sirajuddin (UniSIRAJ)",
      period: "Sep 2023 – Dec 2025 | Perlis, Malaysia",
      bullets: [
        "Delivered tier-1 and tier-2 hardware, software, and network incident resolution while administering Active Directory provisioning, access controls, Group Policy, and campus endpoint security.",
      ],
    },
  ],
  keyProjects: [
    {
      heading: "Lab Allocation Engine (Lab-Slot) — Full-Stack Monorepo",
      meta: "github.com/usmanalyt/lab-allocation-engine",
      bullets: [
        "Built a TypeScript (95%), React 19, Vite, Express.js, and PostgreSQL/Prisma monorepo with Node-cron scheduling, JWT/bcrypt authentication, Zod validation, and Helmet/Rate-Limit hardening across 24 deployments.",
      ],
    },
    {
      heading: "Find My Device: Real-Time Geolocation Platform",
      meta: "Jan 2026 – Present",
      bullets: [
        "Developed a React Native/Expo mobile client streaming live GPS telemetry to a JWT-secured Node.js/MongoDB API with a Leaflet.js geospatial dashboard for scalable IoT tracking.",
      ],
    },
    {
      heading:
        "AI Roadmap: Autonomous Academic & Career Advisor (Team Lead, 4 Developers)",
      meta: "github.com/Abdulbk2/AI-Roadmap",
      bullets: [
        "Co-led a 4-developer team delivering an AI platform for personalised course pathways, career roadmaps, and real-time interview guidance, owning sprint planning and delivery.",
      ],
    },
  ],
  awardsLeadership: [
    {
      lead: "Dean's List Award (2x)",
      body: " — Faculty of Muamalat, Management and Technology (FMPT), UniSIRAJ (Semesters February 2025/2026 & September 2025/2026).",
    },
    {
      lead: "Anugerah Pelajar Prihatin dan Berbakti (Caring and Dedicated Student Award)",
      body: " — Majlis Anugerah Dekan, FMPT, UniSIRAJ (Academic Session 2025/2026).",
    },
    {
      lead: "Gold Award (Category B)",
      body: " — UniSID International Innovation, Invention & Design Competition, UniSIRAJ (CIA Helpdesk System).",
    },
    {
      lead: "Academic & Intellectual EXCO",
      body: " — Student Representative Council (MPP), UniSIRAJ (2024 – 2025).",
    },
    {
      lead: "Certifications:",
      body: " Software Development Certificate (3MTT, NITDA, Sep 2026); AI for Good Workshop (AI Singapore & Meta, Jun 2026); IoT Professional Workshop (UUM Makerspace).",
    },
  ],
  referees: [
    {
      name: "Ts. Mohd Zaki bin Shahabuddin (MBOT P.Tech)",
      role: " — Lecturer, Faculty of Muamalat, Management and Technology (FMPT), UniSIRAJ",
      contact: "Phone: +6012 456 9890 | Email: mzaki@unisiraj.edu.my",
    },
    {
      name: "Mr. Izwan Nurli bin Mat Bistaman",
      role: " — Lecturer, Department of Information Technology, UniSIRAJ, Malaysia",
      contact: "Phone: +601 26896310 | Email: izwan@unisiraj.edu.my",
    },
  ],
} as const;
