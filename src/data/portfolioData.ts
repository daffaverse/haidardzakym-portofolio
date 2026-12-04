/**
 * Single Source of Truth — Bilingual Creative Portfolio (`en` Default | `id` Switchable)
 * Owner: Haidar Dzaky Musyaffa
 *
 * RULES:
 * - Default language is `'en'` (100% natural, grammatical English).
 * - Secondary language is `'id'` (natural, assertive professional Indonesian).
 * - Wrap focal phrases in **double asterisks** for assertive bold contrast.
 * - High school (SMA) education & achievements are intentionally excluded.
 * - All replaceable image paths live in `PORTFOLIO_MEDIA` so `scripts/sync-assets.mjs`
 *   updates both `en` and `id` automatically from a single place!
 */

import { aspectHintFromSize, resolveAsset } from './assetResolver.ts';
import { PROJECT_PREVIEWS } from './projectPreviews.generated.ts';

export type PortfolioLang = 'en' | 'id';

export type AspectHint = 'landscape' | 'portrait' | 'square' | 'contain';

export type TechKey =
  | 'php'
  | 'javascript'
  | 'python'
  | 'sql'
  | 'laravel'
  | 'react'
  | 'fastapi'
  | 'prisma'
  | 'html5'
  | 'css3'
  | 'tailwindcss'
  | 'rest-api'
  | 'mysql'
  | 'postgresql'
  | 'sqlite'
  | 'firestore'
  | 'docker'
  | 'jenkins'
  | 'gcp'
  | 'git'
  | 'github'
  | 'n8n'
  | 'midtrans'
  | 'llm';

export interface TechItem {
  key: TechKey;
  name: string;
  logo: string;
  category: 'web' | 'database' | 'devops' | 'automation';
}

export interface MediaSlot {
  src: string;
  alt: string;
  caption?: string;
  aspectHint: AspectHint;
}

export interface NavSection {
  id: 'home' | 'profile' | 'experience' | 'projects' | 'achievements' | 'certifications';
  label: string;
  route: string;
  slideStartIndex: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  companyLogo: string;
  techStack: TechKey[];
  highlights: string[];
  documentation: MediaSlot[];
}

export interface ProjectItem {
  indexLabel: string;
  slug: 'market-dashboard' | 'dollar-katalog' | 'klinik' | 'skinpal';
  shortName: string;
  title: string;
  subtitle: string;
  period: string;
  internalRoute: string;
  ctaLabel: string;
  liveUrl?: string;
  repoUrl?: string;
  companyOrContextLogo?: string;
  techStack: TechKey[];
  mainThumbnail: MediaSlot;
  highlights: string[];
  architectureLabel: string;
  architectureNote: string;
  documentation: MediaSlot[];
}

export interface AchievementTrainingItem {
  id: string;
  program: string;
  organizer: string;
  roleOrBadge: string;
  period: string;
  organizerLogo: string;
  techStack: TechKey[];
  highlights: string[];
  documentation: MediaSlot[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verifyLabel: string;
  verifyUrl: string;
  issuerLogo: string;
  techStack: TechKey[];
  certificateImage: MediaSlot;
}

export interface PortfolioContent {
  lang: PortfolioLang;
  uiLabels: {
    coverKicker: string;
    aboutSectionTag: string;
    eduSectionTag: string;
    eduHeading: string;
    eduPublicationBadge: string;
    eduToolsLabel: string;
    skillsSectionTag: string;
    skillsHeading: string;
    toolsGridHeading: string;
    techSkillsCardHeading: string;
    softSkillsCardHeading: string;
    expSectionTag: string;
    expHeading: string;
    projectsSectionTag: string;
    projectTechLabel: string;
    projectContribLabel: string;
    achievementsSectionTag: string;
    achievementsHeading: string;
    certsSectionTag: string;
    certsHeading: string;
    closingConnectLabel: string;
  };
  navbar: NavSection[];
  cover: {
    giantTitle: string;
    fullName: string;
    spacedName: string;
    roleTagline: string;
    email: string;
    university: string;
    location: string;
    cutoutPortrait: MediaSlot;
  };
  profile: {
    greetingHeadline: string;
    summaryParagraph: string;
    biodataQuickFacts: { label: string; value: string }[];
    contacts: {
      email: string;
      phone: string;
      whatsappUrl: string;
      linkedinLabel: string;
      linkedinUrl: string;
      githubLabel: string;
      githubUrl: string;
    };
    aboutCutout: MediaSlot;
    education: {
      institution: string;
      degree: string;
      gpaLabel: string;
      gpa: string;
      period: string;
      logo: string;
      focusAreas: string[];
      highlights: string[];
      publicationTitle: string;
      publicationUrl: string;
      techStack: TechKey[];
      documentation: MediaSlot[];
    };
    skills: {
      cutoutPortrait: MediaSlot;
      featuredToolKeys: TechKey[];
      technicalGroups: { group: string; items: string[] }[];
      softSkills: string[];
    };
  };
  experiences: ExperienceItem[];
  projectsCover: {
    giantTitle: string;
    subTitle: string;
    helperNote: string;
    cutoutPortrait: MediaSlot;
  };
  projects: ProjectItem[];
  achievementsAndTraining: AchievementTrainingItem[];
  certifications: CertificationItem[];
  closing: {
    giantTitle: string;
    ctaHeadline: string;
    ctaSubtext: string;
    cutoutPortrait: MediaSlot;
  };
}

export const DEFAULT_LANG: PortfolioLang = 'en';

export const TECH_LOGOS: Record<TechKey, TechItem> = {
  php: { key: 'php', name: 'PHP', logo: '/portfolio/logos/tech/php.svg', category: 'web' },
  javascript: { key: 'javascript', name: 'JavaScript', logo: '/portfolio/logos/tech/javascript.svg', category: 'web' },
  python: { key: 'python', name: 'Python', logo: '/portfolio/logos/tech/python.svg', category: 'web' },
  sql: { key: 'sql', name: 'SQL', logo: '/portfolio/logos/tech/sql.svg', category: 'database' },
  laravel: { key: 'laravel', name: 'Laravel', logo: '/portfolio/logos/tech/laravel.svg', category: 'web' },
  react: { key: 'react', name: 'React.js', logo: '/portfolio/logos/tech/react.svg', category: 'web' },
  fastapi: { key: 'fastapi', name: 'FastAPI', logo: '/portfolio/logos/tech/fastapi.svg', category: 'web' },
  prisma: { key: 'prisma', name: 'Prisma ORM', logo: '/portfolio/logos/tech/prisma.svg', category: 'database' },
  html5: { key: 'html5', name: 'HTML5', logo: '/portfolio/logos/tech/html5.svg', category: 'web' },
  css3: { key: 'css3', name: 'CSS3', logo: '/portfolio/logos/tech/css3.svg', category: 'web' },
  tailwindcss: { key: 'tailwindcss', name: 'Tailwind CSS', logo: '/portfolio/logos/tech/tailwindcss.svg', category: 'web' },
  'rest-api': { key: 'rest-api', name: 'REST API', logo: '/portfolio/logos/tech/rest-api.svg', category: 'web' },
  mysql: { key: 'mysql', name: 'MySQL', logo: '/portfolio/logos/tech/mysql.svg', category: 'database' },
  postgresql: { key: 'postgresql', name: 'PostgreSQL', logo: '/portfolio/logos/tech/postgresql.svg', category: 'database' },
  sqlite: { key: 'sqlite', name: 'SQLite', logo: '/portfolio/logos/tech/sqlite.svg', category: 'database' },
  firestore: { key: 'firestore', name: 'Cloud Firestore', logo: '/portfolio/logos/tech/firestore.svg', category: 'database' },
  docker: { key: 'docker', name: 'Docker', logo: '/portfolio/logos/tech/docker.svg', category: 'devops' },
  jenkins: { key: 'jenkins', name: 'Jenkins CI/CD', logo: '/portfolio/logos/tech/jenkins.svg', category: 'devops' },
  gcp: { key: 'gcp', name: 'Google Cloud (GCP)', logo: '/portfolio/logos/tech/gcp.svg', category: 'devops' },
  git: { key: 'git', name: 'Git', logo: '/portfolio/logos/tech/git.svg', category: 'devops' },
  github: { key: 'github', name: 'GitHub', logo: '/portfolio/logos/tech/github.svg', category: 'devops' },
  n8n: { key: 'n8n', name: 'n8n Automation', logo: '/portfolio/logos/tech/n8n.svg', category: 'automation' },
  midtrans: { key: 'midtrans', name: 'Midtrans Gateway', logo: '/portfolio/logos/tech/midtrans.svg', category: 'web' },
  llm: { key: 'llm', name: 'LLM & Prompt Eng.', logo: '/portfolio/logos/tech/llm.svg', category: 'automation' },
};

/**
 * Shared Media Paths — Automatically synced by `scripts/sync-assets.mjs`
 */
export const PORTFOLIO_MEDIA = {
  portraits: {
    hero: { src: '/portfolio/portraits/hero-cutout.png', alt: 'Haidar Dzaky Musyaffa — Cover Portrait', aspectHint: 'portrait' as AspectHint },
    about: { src: '/portfolio/portraits/about-cutout.svg', alt: 'Haidar Dzaky Musyaffa — Profile Portrait', aspectHint: 'portrait' as AspectHint },
    skills: { src: '/portfolio/portraits/skills-cutout.svg', alt: 'Haidar Dzaky Musyaffa — Skills Portrait', aspectHint: 'portrait' as AspectHint },
    projects: { src: '/portfolio/portraits/projects-cutout.svg', alt: 'Haidar Dzaky Musyaffa — Projects Portrait', aspectHint: 'portrait' as AspectHint },
    closing: { src: '/portfolio/portraits/closing-cutout.svg', alt: 'Haidar Dzaky Musyaffa — Closing Portrait', aspectHint: 'portrait' as AspectHint },
  },
  logos: {
    uns: '/portfolio/logos/companies/uns.png',
    dexza: '/portfolio/logos/companies/dexza-purnama.svg',
    kamarPelajar: '/portfolio/logos/companies/kamar-pelajar.svg',
    idcamp: '/portfolio/logos/companies/idcamp.png',
    bangkit: '/portfolio/logos/companies/bangkit.svg',
    dicoding: '/portfolio/logos/companies/dicoding.svg',
    gcp: '/portfolio/logos/tech/gcp.svg',
  },
  educationDocs: [
    { src: '/portfolio/education/uns-campus-landscape.svg', alt: 'Universitas Sebelas Maret Campus Documentation', aspectHint: 'landscape' as AspectHint },
    { src: '/portfolio/education/uns-publication-portrait.svg', alt: 'Anomaly Detection Scientific Publication', aspectHint: 'portrait' as AspectHint },
    { src: '/portfolio/education/uns-lab-square.svg', alt: 'Informatics Academic Activity', aspectHint: 'square' as AspectHint },
    { src: '/portfolio/education/uns-thesis-square.svg', alt: 'Undergraduate Thesis Documentation', aspectHint: 'square' as AspectHint },
  ],
  experienceDocs: {
    dexza: [
      { src: '/portfolio/experience/dexza-work-landscape.svg', alt: 'Dexza Purnama Client Web Systems', aspectHint: 'landscape' as AspectHint },
      { src: '/portfolio/experience/dexza-team-portrait.svg', alt: 'Dexza Purnama Engineering Team Solo', aspectHint: 'portrait' as AspectHint },
    ],
    kamarPelajar: [
      { src: '/portfolio/experience/kamarpelajar-crm-landscape.svg', alt: 'Kamar Pelajar Booking & CRM Platform', aspectHint: 'landscape' as AspectHint },
      { src: '/portfolio/experience/kamarpelajar-remote-square.svg', alt: 'Kamar Pelajar Remote Sweden Sprint', aspectHint: 'square' as AspectHint },
    ],
  },
  projectMedia: {
    marketDashboard: {
      main: { src: '/portfolio/projects/market-dashboard/thumbnail-main.svg', alt: 'Market Intelligence Dashboard Preview', aspectHint: 'contain' as AspectHint },
      docs: [
        { src: '/portfolio/projects/market-dashboard/doc-detail-1.svg', alt: 'Anomaly Detection & Majority Voting Pipeline', aspectHint: 'landscape' as AspectHint },
        { src: '/portfolio/projects/market-dashboard/doc-detail-2.svg', alt: 'Automated Stock Signal Messaging Alerts', aspectHint: 'portrait' as AspectHint },
      ],
    },
    dollarKatalog: {
      main: { src: '/portfolio/projects/dollar-katalog/thumbnail-main.svg', alt: 'Dollar Katalog Furniture Inventory Preview', aspectHint: 'contain' as AspectHint },
      docs: [
        { src: '/portfolio/projects/dollar-katalog/doc-detail-1.svg', alt: 'Real-Time Furniture Stock Management', aspectHint: 'landscape' as AspectHint },
        { src: '/portfolio/projects/dollar-katalog/doc-detail-2.svg', alt: 'Responsive Furniture Product Catalog', aspectHint: 'portrait' as AspectHint },
      ],
    },
    klinik: {
      main: { src: '/portfolio/projects/klinik/thumbnail-main.svg', alt: 'Hospital Queue & Management System Preview', aspectHint: 'contain' as AspectHint },
      docs: [
        { src: '/portfolio/projects/klinik/doc-detail-1.svg', alt: 'Live Patient Queue Display', aspectHint: 'landscape' as AspectHint },
        { src: '/portfolio/projects/klinik/doc-detail-2.svg', alt: 'Automated Midtrans Payment Webhook Flow', aspectHint: 'portrait' as AspectHint },
      ],
    },
    skinpal: {
      main: { src: '/portfolio/projects/skinpal/thumbnail-main.svg', alt: 'Skinpal Cloud Run Architecture Preview', aspectHint: 'contain' as AspectHint },
      docs: [
        { src: '/portfolio/projects/skinpal/doc-detail-1.svg', alt: 'Google Cloud Run, Cloud Storage & Firestore Topology', aspectHint: 'landscape' as AspectHint },
        { src: '/portfolio/projects/skinpal/doc-detail-2.svg', alt: 'Skin Image REST API Processing Flow', aspectHint: 'portrait' as AspectHint },
      ],
    },
  },
  achievementDocs: {
    idcamp: [
      { src: '/portfolio/achievements/idcamp-top75-landscape.svg', alt: 'IDCamp Top 75 DevOps Finalist Recognition', aspectHint: 'landscape' as AspectHint },
    ],
    bangkit: [
      { src: '/portfolio/achievements/bangkit-cohort-portrait.svg', alt: 'Bangkit Academy Cloud Computing Cohort', aspectHint: 'portrait' as AspectHint },
      { src: '/portfolio/achievements/bangkit-team-square.svg', alt: 'MSIB Capstone Collaboration', aspectHint: 'square' as AspectHint },
    ],
  },
  certificationImages: {
    gcpAce: { src: '/portfolio/certifications/gcp-ace-cert.svg', alt: 'Google Associate Cloud Engineer Certificate', aspectHint: 'contain' as AspectHint },
    idcampDevops: { src: '/portfolio/certifications/idcamp-devops-cert.svg', alt: 'IDCamp & Dicoding DevOps Certificate', aspectHint: 'contain' as AspectHint },
    bangkitCloud: { src: '/portfolio/certifications/bangkit-cloud-cert.svg', alt: 'Bangkit Cloud Computing Certificate', aspectHint: 'contain' as AspectHint },
    courses25Plus: { src: '/portfolio/certifications/courses-25plus-collage.svg', alt: '25+ Course Certificates Collection', aspectHint: 'contain' as AspectHint },
  },
};

const SHARED_CONTACTS = {
  email: 'haidardzaky333@gmail.com',
  phone: '+62 812-8461-9274',
  whatsappUrl: 'https://wa.me/6281284619274',
  linkedinLabel: 'haidardzakym',
  linkedinUrl: 'https://linkedin.com/in/haidardzakym',
  githubLabel: 'daffaverse',
  githubUrl: 'https://github.com/daffaverse',
};

const FEATURED_TOOL_KEYS: TechKey[] = [
  'laravel',
  'react',
  'fastapi',
  'javascript',
  'php',
  'python',
  'mysql',
  'postgresql',
  'firestore',
  'docker',
  'jenkins',
  'gcp',
  'git',
  'github',
  'n8n',
];

export const PORTFOLIO_I18N_RAW: Record<PortfolioLang, PortfolioContent> = {
  // ===========================================================================
  // 1. DEFAULT LANGUAGE: ENGLISH ('en') — 100% Polished Professional English
  // ===========================================================================
  en: {
    lang: 'en',
    uiLabels: {
      coverKicker: '// CREATIVE ENGINEERING PORTFOLIO — SOFTWARE, CLOUD & DEVOPS',
      aboutSectionTag: '[ 02.1 // PROFILE & SUMMARY ]',
      eduSectionTag: '[ 02.2 // FORMAL EDUCATION ]',
      eduHeading: 'EDUCATION',
      eduPublicationBadge: 'FEATURED SCIENTIFIC PUBLICATION',
      eduToolsLabel: 'CORE ACADEMIC & RESEARCH STACK:',
      skillsSectionTag: '[ 02.3 // SKILLS & STACK ]',
      skillsHeading: 'PERSONAL & TECHNICAL SKILLS',
      toolsGridHeading: 'TOOLS & TECH STACK',
      techSkillsCardHeading: 'TECHNICAL SKILLS',
      softSkillsCardHeading: 'SOFT SKILLS & WORK ETHIC',
      expSectionTag: '[ 03 // PROFESSIONAL EXPERIENCE ]',
      expHeading: 'PROFESSIONAL EXPERIENCE',
      projectsSectionTag: '[ 04 // SELECTED PROJECTS ]',
      projectTechLabel: 'TECH STACK & INFRASTRUCTURE:',
      projectContribLabel: 'KEY ENGINEERING CONTRIBUTIONS:',
      achievementsSectionTag: '[ 05 // ACHIEVEMENTS & TRAINING ]',
      achievementsHeading: 'ACHIEVEMENTS & INTENSIVE TRAINING',
      certsSectionTag: '[ 06 // CERTIFICATIONS ]',
      certsHeading: 'CERTIFICATIONS & CREDENTIALS',
      closingConnectLabel: 'CLICK TO CONNECT DIRECTLY:',
    },
    navbar: [
      { id: 'home', label: 'HOME', route: '/', slideStartIndex: 0 },
      { id: 'profile', label: 'PROFILE', route: '/profile', slideStartIndex: 1 },
      { id: 'experience', label: 'EXPERIENCE', route: '/experience', slideStartIndex: 4 },
      { id: 'projects', label: 'PROJECTS', route: '/projects', slideStartIndex: 5 },
      { id: 'achievements', label: 'ACHIEVEMENTS', route: '/achievements', slideStartIndex: 10 },
      { id: 'certifications', label: 'CERTIFICATIONS', route: '/certifications', slideStartIndex: 11 },
    ],
    cover: {
      giantTitle: 'PORTFOLIO',
      fullName: 'Haidar Dzaky Musyaffa',
      spacedName: 'HAIDAR DZAKY MUSYAFFA',
      roleTagline:
        '**Junior IT Intern**  •  **Software Developer**  •  **Laravel, JavaScript, SQL**  •  **Cloud & DevOps**',
      email: 'haidardzaky333@gmail.com',
      university: 'Universitas Sebelas Maret',
      location: 'Bekasi, Indonesia (Open to Onsite in Jakarta)',
      cutoutPortrait: PORTFOLIO_MEDIA.portraits.hero,
    },
    profile: {
      greetingHeadline: "HELLO, I'M\nHAIDAR!",
      summaryParagraph:
        '**Informatics graduate** from **Universitas Sebelas Maret (GPA 3.40/4.00)** seeking a **Junior IT internship**, with hands-on experience **building and deploying production web and full-stack applications**. Proficient in **Laravel, JavaScript, and SQL**, backed by a **Google Associate Cloud Engineer certification** and practical **DevOps experience (Docker, Jenkins CI/CD, GCP)**. Recognized as a **Top 75 awardee among 1,000+ participants** in the **IDCamp DevOps Scholarship Program**. **Adaptable, self-driven**, and open to **onsite placement in Jakarta**.',
      biodataQuickFacts: [
        { label: 'Location', value: '**Bekasi, Indonesia** (Ready for **Onsite Placement in Jakarta**)' },
        { label: 'Target Focus', value: '**Junior IT Intern • Full-Stack Web • Cloud & DevOps**' },
        { label: 'Core Credential', value: '**Google Cloud Certified — Associate Cloud Engineer (ACE)**' },
      ],
      contacts: SHARED_CONTACTS,
      aboutCutout: PORTFOLIO_MEDIA.portraits.about,
      education: {
        institution: 'UNIVERSITAS SEBELAS MARET (UNS)',
        degree: 'Bachelor of Computer Science (Informatics)',
        gpaLabel: 'GPA',
        gpa: '3.40 / 4.00',
        period: '2022 – 2026',
        logo: PORTFOLIO_MEDIA.logos.uns,
        focusAreas: ['Full-Stack Web Engineering', 'Cloud & DevOps Infrastructure', 'Anomaly Detection ML'],
        highlights: [
          'Authored **Peer-Reviewed Research Publication**: **Semantic K-Partitioned in Rotated Isolation Forest for Anomaly Detection**.',
          'Completed the **MSIB Bangkit Cloud Computing Cohort** and **IDCamp Expert-Level DevOps Scholarship** alongside undergraduate research.',
        ],
        publicationTitle: 'Semantic K-Partitioned in Rotated Isolation Forest for Anomaly Detection',
        publicationUrl: 'https://uns.id/publication-SemanticEnsembleK-PartitionedinRIF',
        techStack: ['python', 'laravel', 'javascript', 'sql', 'gcp', 'docker'],
        documentation: PORTFOLIO_MEDIA.educationDocs,
      },
      skills: {
        cutoutPortrait: PORTFOLIO_MEDIA.portraits.skills,
        featuredToolKeys: FEATURED_TOOL_KEYS,
        technicalGroups: [
          {
            group: 'Programming & Web',
            items: [
              '**PHP**, **JavaScript**, **Python**, **SQL**',
              '**Laravel**, **React.js**, **FastAPI**',
              '**RESTful API** Design & **HTML/CSS/Tailwind**',
            ],
          },
          {
            group: 'Databases & ORM',
            items: [
              '**MySQL** & **PostgreSQL** (Relational)',
              '**SQLite** & **Prisma ORM**',
              '**Google Cloud Firestore** (NoSQL)',
            ],
          },
          {
            group: 'DevOps & Cloud',
            items: [
              '**Docker** Containers & **Jenkins (CI/CD)**',
              '**GCP** (**GKE**, **Cloud Run**, **IAM**, **Cloud Storage**)',
              '**Git** & **GitHub** Workflows',
            ],
          },
          {
            group: 'Automation & AI',
            items: ['**n8n** Workflow Automation', '**LLM Integration** & **Prompt Engineering**'],
          },
        ],
        softSkills: [
          '**Adaptable** in Fast-Paced Engineering Teams',
          '**Self-Driven Ownership** & Execution Discipline',
          '**Analytical & Structured Problem Solving**',
          '**Cross-Functional & International Remote Collaboration**',
          '**High Attention to System Reliability & Detail**',
          '**Clear Technical Documentation & Communication**',
        ],
      },
    },
    experiences: [
      {
        id: 'dexza-purnama',
        role: 'Web Developer Intern',
        company: 'DEXZA PURNAMA',
        location: 'Solo, Indonesia',
        period: 'Feb 2026 – May 2026',
        companyLogo: PORTFOLIO_MEDIA.logos.dexza,
        techStack: ['laravel', 'php', 'javascript', 'mysql', 'tailwindcss', 'git'],
        highlights: [
          '**Built and deployed production digital catalog systems** and **company profile websites** tailored for client businesses.',
          '**Optimized frontend delivery and SQL queries** for **fast page loading**, clean structure, and responsive cross-device usability.',
        ],
        documentation: PORTFOLIO_MEDIA.experienceDocs.dexza,
      },
      {
        id: 'kamar-pelajar',
        role: 'IT Intern',
        company: 'KAMAR PELAJAR',
        location: 'Remote (Sweden)',
        period: 'Jan 2026 – Mar 2026',
        companyLogo: PORTFOLIO_MEDIA.logos.kamarPelajar,
        techStack: ['laravel', 'javascript', 'sql', 'rest-api', 'n8n', 'github'],
        highlights: [
          '**Built Reservation, Booking, and CRM modules** supporting an **international student housing and service platform**.',
          'Engineered **automated status-tracking workflows** to streamline booking lifecycles and distributed remote operations.',
        ],
        documentation: PORTFOLIO_MEDIA.experienceDocs.kamarPelajar,
      },
    ],
    projectsCover: {
      giantTitle: 'PROJECT',
      subTitle: 'PORTFOLIO',
      helperNote: 'Click any project preview card or route button to inspect its architecture and live application.',
      cutoutPortrait: PORTFOLIO_MEDIA.portraits.projects,
    },
    projects: [
      {
        indexLabel: 'PROJECT 01.',
        slug: 'market-dashboard',
        shortName: 'Market Dashboard',
        title: 'MARKET INTELLIGENCE DASHBOARD (INDONESIAN STOCKS)',
        subtitle: 'ML-Powered Stock Ranking, Anomaly Detection & Real-Time Alerts',
        period: 'Aug 2026 – Oct 2026',
        internalRoute: '/projects/market-dashboard',
        ctaLabel: 'OPEN LIVE / ROUTE ->',
        liveUrl: '',
        repoUrl: 'https://github.com/daffaverse',
        techStack: ['react', 'fastapi', 'prisma', 'python', 'postgresql', 'docker'],
        mainThumbnail: PORTFOLIO_MEDIA.projectMedia.marketDashboard.main,
        highlights: [
          'Built an **ML-powered stock ranking engine** combining **anomaly detection** and **majority-voting** algorithms for Indonesian equities.',
          'Developed an interactive **React.js + FastAPI web dashboard** backed by **Prisma ORM** for rapid market screening.',
          'Integrated **automated messaging alerts** delivering instant notifications whenever **unusual market signals** emerge.',
        ],
        architectureLabel: 'SYSTEM FLOW // ARCHITECTURE',
        architectureNote: 'React.js UI -> FastAPI Inference & REST API -> Prisma + PostgreSQL -> Automated Messaging Alert Worker',
        documentation: PORTFOLIO_MEDIA.projectMedia.marketDashboard.docs,
      },
      {
        indexLabel: 'PROJECT 02.',
        slug: 'dollar-katalog',
        shortName: 'Dollar Katalog',
        title: 'DOLLAR KATALOG — FURNITURE CATALOG & INVENTORY PLATFORM',
        subtitle: 'High-Volume Product Catalog & Real-Time Stock Visibility',
        period: 'Feb 2025 – Apr 2026',
        internalRoute: '/projects/dollar-katalog',
        ctaLabel: 'OPEN LIVE / ROUTE ->',
        liveUrl: 'https://dollar-furniture.com/',
        repoUrl: 'https://github.com/daffaverse',
        techStack: ['laravel', 'php', 'javascript', 'mysql', 'tailwindcss'],
        mainThumbnail: PORTFOLIO_MEDIA.projectMedia.dollarKatalog.main,
        highlights: [
          'Built a **production catalog and inventory platform** in **Laravel** managing **hundreds of furniture items** across categories.',
          'Engineered **real-time stock visibility** so sales teams and buyers always view accurate item availability.',
          'Optimized **search, category filtering, and media assets** for fast browsing on both mobile and desktop.',
        ],
        architectureLabel: 'SYSTEM FLOW // ARCHITECTURE',
        architectureNote: 'Laravel Full-Stack Catalog -> Indexed MySQL Inventory Engine -> Real-Time Admin Stock Control',
        documentation: PORTFOLIO_MEDIA.projectMedia.dollarKatalog.docs,
      },
      {
        indexLabel: 'PROJECT 03.',
        slug: 'klinik',
        shortName: 'Klinik System',
        title: 'KLINIK — HOSPITAL QUEUE & MANAGEMENT SYSTEM',
        subtitle: 'End-to-End Patient Registration, Live Queueing & Automated Payment Webhooks',
        period: 'Jan 2025 – Aug 2025',
        internalRoute: '/projects/klinik',
        ctaLabel: 'OPEN LIVE / ROUTE ->',
        liveUrl: '',
        repoUrl: 'https://github.com/daffaverse',
        techStack: ['laravel', 'php', 'midtrans', 'mysql', 'javascript', 'rest-api'],
        mainThumbnail: PORTFOLIO_MEDIA.projectMedia.klinik.main,
        highlights: [
          'Developed an **end-to-end patient registration** and **real-time queue management system** powered by **Laravel**.',
          'Integrated **Midtrans payment gateway** with **automated webhook verification** to **eliminate manual invoicing**.',
          'Accelerated clinic front-desk operations through **instant payment reconciliation** and structured visit tracking.',
        ],
        architectureLabel: 'SYSTEM FLOW // ARCHITECTURE',
        architectureNote: 'Patient Registration & Live Queue -> Laravel Core -> Midtrans Payment API + Verified Webhook Handler',
        documentation: PORTFOLIO_MEDIA.projectMedia.klinik.docs,
      },
      {
        indexLabel: 'PROJECT 04.',
        slug: 'skinpal',
        shortName: 'Skinpal App',
        title: 'SKINPAL — CLOUD-NATIVE SKIN ANALYSIS BACKEND',
        subtitle: 'Containerized FastAPI Service on Google Cloud Run with Least-Privilege IAM',
        period: 'Aug 2024 – Jan 2025',
        internalRoute: '/projects/skinpal',
        ctaLabel: 'OPEN PITCH VIDEO ->',
        liveUrl: 'https://www.youtube.com/watch?v=taxuwjVi_RE',
        repoUrl: 'https://github.com/SkinPal',
        companyOrContextLogo: PORTFOLIO_MEDIA.logos.bangkit,
        techStack: ['fastapi', 'python', 'docker', 'gcp', 'firestore', 'rest-api'],
        mainThumbnail: PORTFOLIO_MEDIA.projectMedia.skinpal.main,
        highlights: [
          '**Built and containerized RESTful APIs** using **FastAPI and Docker** on **Google Cloud Run** for **skin image processing**.',
          'Managed media assets in **Google Cloud Storage** and structured user analysis history in **Cloud Firestore**.',
          'Enforced **least-privilege GCP IAM policies** across service accounts to **secure service access and user data**.',
        ],
        architectureLabel: 'SYSTEM FLOW // ARCHITECTURE',
        architectureNote: 'Mobile App -> Dockerized FastAPI on Cloud Run -> Cloud Storage + Firestore Protected by GCP IAM',
        documentation: PORTFOLIO_MEDIA.projectMedia.skinpal.docs,
      },
    ],
    achievementsAndTraining: [
      {
        id: 'idcamp-devops',
        program: 'IDCamp — DevOps Engineer Scholarship Program',
        organizer: 'Indosat Ooredoo Hutchison (IOH)',
        roleOrBadge: 'TOP 75 FINALIST / 1,000+ PARTICIPANTS',
        period: '2024 – 2025',
        organizerLogo: PORTFOLIO_MEDIA.logos.idcamp,
        techStack: ['docker', 'jenkins', 'gcp', 'git', 'github'],
        highlights: [
          'Selected among the **Top 75 finalists out of 1,000+ participants** nationwide in the **Expert-level DevOps curriculum**.',
          'Built **automated CI/CD pipelines (Jenkins)**, **Dockerized deployments**, Linux server setups, and system monitoring.',
        ],
        documentation: PORTFOLIO_MEDIA.achievementDocs.idcamp,
      },
      {
        id: 'bangkit-cloud',
        program: 'Bangkit Academy — Cloud Computing Specialization',
        organizer: 'Google, GoTo, Traveloka (MSIB)',
        roleOrBadge: 'MSIB COHORT & GOOGLE ACE CERTIFIED',
        period: 'Aug 2024 – Dec 2024',
        organizerLogo: PORTFOLIO_MEDIA.logos.bangkit,
        techStack: ['gcp', 'docker', 'fastapi', 'python', 'firestore'],
        highlights: [
          'Selected for the national **MSIB Bangkit cohort** backed by **Google, GoTo, and Traveloka**.',
          'Delivered a cross-functional **cloud capstone application** and earned the **Google Associate Cloud Engineer certification**.',
        ],
        documentation: PORTFOLIO_MEDIA.achievementDocs.bangkit,
      },
    ],
    certifications: [
      {
        id: 'gcp-ace',
        title: 'Associate Cloud Engineer (ACE)',
        issuer: 'Google Cloud',
        date: 'May 2025',
        verifyLabel: 'Verify on Credly',
        verifyUrl: 'https://www.credly.com/badges/c0615316-0171-4844-9cfe-890abb5ba12f',
        issuerLogo: PORTFOLIO_MEDIA.logos.gcp,
        techStack: ['gcp', 'docker'],
        certificateImage: PORTFOLIO_MEDIA.certificationImages.gcpAce,
      },
      {
        id: 'idcamp-dicoding-devops',
        title: 'DevOps & Backend Engineering Path',
        issuer: 'IDCamp & Dicoding Indonesia',
        date: '2024 – 2025',
        verifyLabel: 'View Certificate',
        verifyUrl: 'https://drive.google.com/drive/folders/1kM3MAY6VM7BAU6zmceEUV1N8Ba0A7j7e',
        issuerLogo: PORTFOLIO_MEDIA.logos.dicoding,
        techStack: ['jenkins', 'docker', 'javascript', 'rest-api'],
        certificateImage: PORTFOLIO_MEDIA.certificationImages.idcampDevops,
      },
      {
        id: 'bangkit-msib-cert',
        title: 'Cloud Computing Specialization',
        issuer: 'MSIB x Bangkit Academy (Google, GoTo, Traveloka)',
        date: '2024',
        verifyLabel: 'View Certificate',
        verifyUrl: 'https://drive.google.com/drive/folders/1kM3MAY6VM7BAU6zmceEUV1N8Ba0A7j7e',
        issuerLogo: PORTFOLIO_MEDIA.logos.bangkit,
        techStack: ['gcp', 'fastapi', 'firestore'],
        certificateImage: PORTFOLIO_MEDIA.certificationImages.bangkitCloud,
      },
      {
        id: 'courses-25plus',
        title: '25+ Course Certificates (Web, Cloud & AI)',
        issuer: 'Coursera • Dicoding • Udemy',
        date: '2024 – 2026',
        verifyLabel: 'Browse Credentials',
        verifyUrl: 'https://drive.google.com/drive/folders/1kM3MAY6VM7BAU6zmceEUV1N8Ba0A7j7e',
        issuerLogo: PORTFOLIO_MEDIA.logos.idcamp,
        techStack: ['laravel', 'react', 'python', 'sql', 'llm'],
        certificateImage: PORTFOLIO_MEDIA.certificationImages.courses25Plus,
      },
    ],
    closing: {
      giantTitle: 'THANK YOU',
      ctaHeadline: "LET'S WORK\nTOGETHER",
      ctaSubtext:
        'Ready to contribute as a **Junior IT Intern / Software & Cloud Developer** with **clean code**, **reliable deployments**, and **fast execution**.',
      cutoutPortrait: PORTFOLIO_MEDIA.portraits.closing,
    },
  },

  // ===========================================================================
  // 2. SECONDARY LANGUAGE: BAHASA INDONESIA ('id') — Lugas, Baik & Profesional
  // ===========================================================================
  id: {
    lang: 'id',
    uiLabels: {
      coverKicker: '// PORTOFOLIO REKAYASA PERANGKAT LUNAK, CLOUD & DEVOPS',
      aboutSectionTag: '[ 02.1 // PROFIL & RINGKASAN ]',
      eduSectionTag: '[ 02.2 // PENDIDIKAN FORMAL ]',
      eduHeading: 'PENDIDIKAN',
      eduPublicationBadge: 'PUBLIKASI ILMIAH UNGGULAN',
      eduToolsLabel: 'TEKNOLOGI AKADEMIK & RISET UTAMA:',
      skillsSectionTag: '[ 02.3 // KEAHLIAN & TEKNOLOGI ]',
      skillsHeading: 'KEAHLIAN TEKNIS & PERSONAL',
      toolsGridHeading: 'TOOLS & TECH STACK',
      techSkillsCardHeading: 'KEAHLIAN TEKNIS (HARD SKILLS)',
      softSkillsCardHeading: 'KEAHLIAN PERSONAL & ETOS KERJA',
      expSectionTag: '[ 03 // PENGALAMAN PROFESIONAL ]',
      expHeading: 'PENGALAMAN PROFESIONAL',
      projectsSectionTag: '[ 04 // PROYEK PILIHAN ]',
      projectTechLabel: 'TECH STACK & INFRASTRUKTUR:',
      projectContribLabel: 'KONTRIBUSI TEKNIS UTAMA:',
      achievementsSectionTag: '[ 05 // PENCAPAIAN & PELATIHAN ]',
      achievementsHeading: 'PENCAPAIAN & PELATIHAN INTENSIF',
      certsSectionTag: '[ 06 // SERTIFIKASI RESMI ]',
      certsHeading: 'SERTIFIKASI & KREDENSIAL',
      closingConnectLabel: 'HUBUNGI LANGSUNG MELALUI:',
    },
    navbar: [
      { id: 'home', label: 'BERANDA', route: '/', slideStartIndex: 0 },
      { id: 'profile', label: 'PROFIL', route: '/profile', slideStartIndex: 1 },
      { id: 'experience', label: 'PENGALAMAN', route: '/experience', slideStartIndex: 4 },
      { id: 'projects', label: 'PROYEK', route: '/projects', slideStartIndex: 5 },
      { id: 'achievements', label: 'PENCAPAIAN', route: '/achievements', slideStartIndex: 10 },
      { id: 'certifications', label: 'SERTIFIKASI', route: '/certifications', slideStartIndex: 11 },
    ],
    cover: {
      giantTitle: 'PORTFOLIO',
      fullName: 'Haidar Dzaky Musyaffa',
      spacedName: 'HAIDAR DZAKY MUSYAFFA',
      roleTagline:
        '**Junior IT Intern**  •  **Software Developer**  •  **Laravel, JavaScript, SQL**  •  **Cloud & DevOps**',
      email: 'haidardzaky333@gmail.com',
      university: 'Universitas Sebelas Maret',
      location: 'Bekasi, Indonesia (Siap Penempatan Onsite Jakarta)',
      cutoutPortrait: PORTFOLIO_MEDIA.portraits.hero,
    },
    profile: {
      greetingHeadline: 'HALO, SAYA\nHAIDAR!',
      summaryParagraph:
        '**Lulusan S1 Informatika** dari **Universitas Sebelas Maret (IPK 3.40/4.00)** yang berfokus pada peran **Junior IT Intern**, dengan pengalaman langsung **membangun serta men-deploy aplikasi web dan full-stack ke lingkungan produksi**. Mahir menggunakan **Laravel, JavaScript, dan SQL**, didukung sertifikasi resmi **Google Associate Cloud Engineer** serta praktik **DevOps (Docker, Jenkins CI/CD, GCP)**. Terpilih sebagai **Top 75 penerima beasiswa terbaik dari 1.000+ peserta** pada program **IDCamp DevOps Scholarship**. **Adaptif, berinisiatif tinggi**, dan siap untuk **penempatan onsite di Jakarta**.',
      biodataQuickFacts: [
        { label: 'Domisili', value: '**Bekasi, Indonesia** (Siap **Penempatan Onsite di Jakarta**)' },
        { label: 'Fokus Peran', value: '**Junior IT Intern • Full-Stack Web • Cloud & DevOps**' },
        { label: 'Sertifikasi Utama', value: '**Google Cloud Certified — Associate Cloud Engineer (ACE)**' },
      ],
      contacts: SHARED_CONTACTS,
      aboutCutout: PORTFOLIO_MEDIA.portraits.about,
      education: {
        institution: 'UNIVERSITAS SEBELAS MARET (UNS)',
        degree: 'Sarjana Ilmu Komputer / Informatika (S.Kom.)',
        gpaLabel: 'IPK',
        gpa: '3.40 / 4.00',
        period: '2022 – 2026',
        logo: PORTFOLIO_MEDIA.logos.uns,
        focusAreas: ['Rekayasa Web Full-Stack', 'Infrastruktur Cloud & DevOps', 'Machine Learning Deteksi Anomali'],
        highlights: [
          'Penulis **Publikasi Ilmiah**: **Semantic K-Partitioned in Rotated Isolation Forest for Anomaly Detection**.',
          'Menyelesaikan **MSIB Bangkit Cloud Computing** serta **Beasiswa IDCamp DevOps Tingkat Expert** selama masa studi.',
        ],
        publicationTitle: 'Semantic K-Partitioned in Rotated Isolation Forest for Anomaly Detection',
        publicationUrl: 'https://uns.id/publication-SemanticEnsembleK-PartitionedinRIF',
        techStack: ['python', 'laravel', 'javascript', 'sql', 'gcp', 'docker'],
        documentation: PORTFOLIO_MEDIA.educationDocs,
      },
      skills: {
        cutoutPortrait: PORTFOLIO_MEDIA.portraits.skills,
        featuredToolKeys: FEATURED_TOOL_KEYS,
        technicalGroups: [
          {
            group: 'Pemrograman & Web',
            items: [
              '**PHP**, **JavaScript**, **Python**, **SQL**',
              '**Laravel**, **React.js**, **FastAPI**',
              'Arsitektur **RESTful API** & **HTML/CSS/Tailwind**',
            ],
          },
          {
            group: 'Basis Data & ORM',
            items: [
              '**MySQL** & **PostgreSQL** (Relasional)',
              '**SQLite** & **Prisma ORM**',
              '**Google Cloud Firestore** (NoSQL)',
            ],
          },
          {
            group: 'DevOps & Cloud',
            items: [
              'Kontainerisasi **Docker** & **Jenkins (CI/CD)**',
              '**GCP** (**GKE**, **Cloud Run**, **IAM**, **Cloud Storage**)',
              'Manajemen Kode **Git** & **GitHub**',
            ],
          },
          {
            group: 'Otomasi & AI',
            items: ['Otomasi Alur Kerja **n8n**', '**Integrasi LLM** & **Prompt Engineering**'],
          },
        ],
        softSkills: [
          '**Cepat Beradaptasi** di Lingkungan Kerja Dinamis',
          '**Inisiatif Tinggi** & Tanggung Jawab Eksekusi Mandiri',
          '**Pemecahan Masalah secara Analitis & Terstruktur**',
          '**Kolaborasi Tim Lintas Divisi & Remote Internasional**',
          '**Ketelitian Tinggi pada Keandalan Sistem**',
          '**Komunikasi & Dokumentasi Teknis yang Jelas**',
        ],
      },
    },
    experiences: [
      {
        id: 'dexza-purnama',
        role: 'Web Developer Intern',
        company: 'DEXZA PURNAMA',
        location: 'Solo, Indonesia',
        period: 'Feb 2026 – Mei 2026',
        companyLogo: PORTFOLIO_MEDIA.logos.dexza,
        techStack: ['laravel', 'php', 'javascript', 'mysql', 'tailwindcss', 'git'],
        highlights: [
          '**Membangun dan men-deploy sistem katalog digital** serta **website profil perusahaan** siap pakai untuk berbagai klien bisnis.',
          '**Mengoptimalkan performa aset frontend dan kueri database** demi **waktu muat halaman yang cepat** dan tampilan responsif.',
        ],
        documentation: PORTFOLIO_MEDIA.experienceDocs.dexza,
      },
      {
        id: 'kamar-pelajar',
        role: 'IT Intern',
        company: 'KAMAR PELAJAR',
        location: 'Remote (Swedia)',
        period: 'Jan 2026 – Mar 2026',
        companyLogo: PORTFOLIO_MEDIA.logos.kamarPelajar,
        techStack: ['laravel', 'javascript', 'sql', 'rest-api', 'n8n', 'github'],
        highlights: [
          '**Mengembangkan modul Reservasi, Pemesanan (Booking), dan CRM** untuk **platform layanan pelajar internasional**.',
          'Merancang **alur pelacakan status otomatis** guna mempercepat proses administrasi pemesanan lintas negara secara *remote*.',
        ],
        documentation: PORTFOLIO_MEDIA.experienceDocs.kamarPelajar,
      },
    ],
    projectsCover: {
      giantTitle: 'PROJECT',
      subTitle: 'PORTOFOLIO',
      helperNote: 'Klik kotak pratinjau atau tombol route pada setiap proyek untuk melihat detail arsitektur dan aplikasi inti.',
      cutoutPortrait: PORTFOLIO_MEDIA.portraits.projects,
    },
    projects: [
      {
        indexLabel: 'PROYEK 01.',
        slug: 'market-dashboard',
        shortName: 'Market Dashboard',
        title: 'MARKET INTELLIGENCE DASHBOARD (SAHAM INDONESIA)',
        subtitle: 'Pemeringkatan Saham Berbasis ML, Deteksi Anomali & Notifikasi Otomatis',
        period: 'Agu 2026 – Okt 2026',
        internalRoute: '/projects/market-dashboard',
        ctaLabel: 'BUKA WEB / DETAIL ->',
        liveUrl: '',
        repoUrl: 'https://github.com/daffaverse',
        techStack: ['react', 'fastapi', 'prisma', 'python', 'postgresql', 'docker'],
        mainThumbnail: PORTFOLIO_MEDIA.projectMedia.marketDashboard.main,
        highlights: [
          'Membangun **sistem pemeringkatan saham Indonesia berbasis ML** menggunakan kombinasi **anomaly detection** dan **majority voting**.',
          'Mengembangkan **web dashboard interaktif React.js + FastAPI** dengan **Prisma ORM** untuk penyaringan emiten secara cepat.',
          'Mengintegrasikan **notifikasi pesan otomatis** saat terdeteksi **anomali pergerakan harga atau volume perdagangan**.',
        ],
        architectureLabel: 'ALUR SISTEM // ARSITEKTUR',
        architectureNote: 'React.js UI -> FastAPI Inference & REST API -> Prisma + PostgreSQL -> Worker Notifikasi Pesan Otomatis',
        documentation: PORTFOLIO_MEDIA.projectMedia.marketDashboard.docs,
      },
      {
        indexLabel: 'PROYEK 02.',
        slug: 'dollar-katalog',
        shortName: 'Dollar Katalog',
        title: 'DOLLAR KATALOG — PLATFORM KATALOG & INVENTARIS FURNITUR',
        subtitle: 'Manajemen Ratusan Produk Furnitur dengan Visibilitas Stok Real-Time',
        period: 'Feb 2025 – Apr 2026',
        internalRoute: '/projects/dollar-katalog',
        ctaLabel: 'BUKA WEB / DETAIL ->',
        liveUrl: 'https://dollar-furniture.com/',
        repoUrl: 'https://github.com/daffaverse',
        techStack: ['laravel', 'php', 'javascript', 'mysql', 'tailwindcss'],
        mainThumbnail: PORTFOLIO_MEDIA.projectMedia.dollarKatalog.main,
        highlights: [
          'Membangun **platform katalog digital dan inventaris produksi** berbasis **Laravel** yang mengelola **ratusan item furnitur**.',
          'Menyediakan **visibilitas stok secara real-time** sehingga ketersediaan barang selalu akurat bagi pelanggan maupun admin.',
          'Mengoptimalkan **pencarian kategori dan pemuatan gambar produk** agar tetap ringan di perangkat *mobile* dan desktop.',
        ],
        architectureLabel: 'ALUR SISTEM // ARSITEKTUR',
        architectureNote: 'Katalog Full-Stack Laravel -> Basis Data Inventaris MySQL Terindeks -> Panel Kontrol Stok Real-Time',
        documentation: PORTFOLIO_MEDIA.projectMedia.dollarKatalog.docs,
      },
      {
        indexLabel: 'PROYEK 03.',
        slug: 'klinik',
        shortName: 'Sistem Klinik',
        title: 'KLINIK — SISTEM ANTREAN & MANAJEMEN RUMAH SAKIT',
        subtitle: 'Registrasi Pasien Terpadu, Antrean Real-Time & Webhook Pembayaran Midtrans',
        period: 'Jan 2025 – Agu 2025',
        internalRoute: '/projects/klinik',
        ctaLabel: 'BUKA WEB / DETAIL ->',
        liveUrl: '',
        repoUrl: 'https://github.com/daffaverse',
        techStack: ['laravel', 'php', 'midtrans', 'mysql', 'javascript', 'rest-api'],
        mainThumbnail: PORTFOLIO_MEDIA.projectMedia.klinik.main,
        highlights: [
          'Mengembangkan **sistem pendaftaran pasien terpadu (end-to-end)** dan **manajemen antrean poliklinik real-time** menggunakan **Laravel**.',
          'Mengintegrasikan **payment gateway Midtrans** dengan **verifikasi webhook otomatis** sehingga **menghilangkan pembuatan tagihan manual**.',
          'Mempercepat layanan administrasi klinik melalui **rekonsiliasi status pembayaran instan** dan pencatatan kunjungan digital.',
        ],
        architectureLabel: 'ALUR SISTEM // ARSITEKTUR',
        architectureNote: 'Registrasi & Antrean Pasien -> Laravel Core -> API Pembayaran Midtrans + Penangan Webhook Otomatis',
        documentation: PORTFOLIO_MEDIA.projectMedia.klinik.docs,
      },
      {
        indexLabel: 'PROYEK 04.',
        slug: 'skinpal',
        shortName: 'Aplikasi Skinpal',
        title: 'SKINPAL — BACKEND CLOUD ANALISIS KESEHATAN KULIT',
        subtitle: 'Layanan FastAPI Terkontainerisasi di Google Cloud Run dengan Keamanan IAM Ketat',
        period: 'Agu 2024 – Jan 2025',
        internalRoute: '/projects/skinpal',
        ctaLabel: 'BUKA WEB / DETAIL ->',
        liveUrl: '',
        repoUrl: 'https://github.com/daffaverse',
        companyOrContextLogo: PORTFOLIO_MEDIA.logos.bangkit,
        techStack: ['fastapi', 'python', 'docker', 'gcp', 'firestore', 'rest-api'],
        mainThumbnail: PORTFOLIO_MEDIA.projectMedia.skinpal.main,
        highlights: [
          '**Membangun dan mengontainerisasi RESTful API** menggunakan **FastAPI dan Docker** di atas **Google Cloud Run** untuk **pemrosesan citra kulit**.',
          'Mengelola penyimpanan objek citra di **Google Cloud Storage** serta riwayat hasil analisis pengguna pada **Cloud Firestore**.',
          'Menerapkan **kebijakan least-privilege GCP IAM** guna **mengamankan akses antar-layanan dan melindungi privasi data pengguna**.',
        ],
        architectureLabel: 'ALUR SISTEM // ARSITEKTUR',
        architectureNote: 'Aplikasi Mobile -> FastAPI (Docker) di Cloud Run -> Cloud Storage + Firestore dengan Proteksi GCP IAM',
        documentation: PORTFOLIO_MEDIA.projectMedia.skinpal.docs,
      },
    ],
    achievementsAndTraining: [
      {
        id: 'idcamp-devops',
        program: 'IDCamp — Beasiswa DevOps Engineer Program',
        organizer: 'Indosat Ooredoo Hutchison (IOH)',
        roleOrBadge: 'TOP 75 FINALIS DARI 1.000+ PESERTA',
        period: '2024 – 2025',
        organizerLogo: PORTFOLIO_MEDIA.logos.idcamp,
        techStack: ['docker', 'jenkins', 'gcp', 'git', 'github'],
        highlights: [
          'Terpilih dalam jajaran **75 finalis terbaik dari 1.000+ peserta** nasional pada kurikulum **DevOps Engineer tingkat Expert**.',
          'Mendalami **otomasi CI/CD pipeline (Jenkins)**, **kontainerisasi aplikasi**, administrasi server Linux, dan pemantauan produksi.',
        ],
        documentation: PORTFOLIO_MEDIA.achievementDocs.idcamp,
      },
      {
        id: 'bangkit-cloud',
        program: 'Bangkit Academy — Spesialisasi Cloud Computing',
        organizer: 'Google, GoTo, Traveloka (MSIB)',
        roleOrBadge: 'KOHORT MSIB & TERSERTIFIKASI GOOGLE ACE',
        period: 'Agu 2024 – Des 2024',
        organizerLogo: PORTFOLIO_MEDIA.logos.bangkit,
        techStack: ['gcp', 'docker', 'fastapi', 'python', 'firestore'],
        highlights: [
          'Lolos seleksi nasional **kohort MSIB Bangkit Cloud Computing** yang didukung oleh **Google, GoTo, dan Traveloka**.',
          'Merampungkan **proyek capstone berbasis cloud** lintas disiplin serta meraih sertifikasi resmi **Google Associate Cloud Engineer**.',
        ],
        documentation: PORTFOLIO_MEDIA.achievementDocs.bangkit,
      },
    ],
    certifications: [
      {
        id: 'gcp-ace',
        title: 'Associate Cloud Engineer (ACE)',
        issuer: 'Google Cloud',
        date: 'Mei 2025',
        verifyLabel: 'Verifikasi di Credly',
        verifyUrl: '#credly-verify-url',
        issuerLogo: PORTFOLIO_MEDIA.logos.gcp,
        techStack: ['gcp', 'docker'],
        certificateImage: PORTFOLIO_MEDIA.certificationImages.gcpAce,
      },
      {
        id: 'idcamp-dicoding-devops',
        title: 'Alur Belajar DevOps & Backend Engineering',
        issuer: 'IDCamp & Dicoding Indonesia',
        date: '2024 – 2025',
        verifyLabel: 'Lihat Sertifikat',
        verifyUrl: '#dicoding-devops-cert',
        issuerLogo: PORTFOLIO_MEDIA.logos.dicoding,
        techStack: ['jenkins', 'docker', 'javascript', 'rest-api'],
        certificateImage: PORTFOLIO_MEDIA.certificationImages.idcampDevops,
      },
      {
        id: 'bangkit-msib-cert',
        title: 'Spesialisasi Cloud Computing',
        issuer: 'MSIB x Bangkit Academy (Google, GoTo, Traveloka)',
        date: '2024',
        verifyLabel: 'Lihat Sertifikat',
        verifyUrl: '#bangkit-cert',
        issuerLogo: PORTFOLIO_MEDIA.logos.bangkit,
        techStack: ['gcp', 'fastapi', 'firestore'],
        certificateImage: PORTFOLIO_MEDIA.certificationImages.bangkitCloud,
      },
      {
        id: 'courses-25plus',
        title: '25+ Sertifikat Kursus (Web, Cloud & Dasar AI)',
        issuer: 'Coursera • Dicoding • Udemy',
        date: '2024 – 2026',
        verifyLabel: 'Lihat Koleksi Sertifikat',
        verifyUrl: '#all-certificates-drive',
        issuerLogo: PORTFOLIO_MEDIA.logos.idcamp,
        techStack: ['laravel', 'react', 'python', 'sql', 'llm'],
        certificateImage: PORTFOLIO_MEDIA.certificationImages.courses25Plus,
      },
    ],
    closing: {
      giantTitle: 'THANK YOU',
      ctaHeadline: 'MARI BEKERJA\nBERSAMA',
      ctaSubtext:
        'Siap berkontribusi sebagai **Junior IT Intern / Software & Cloud Developer** dengan **kode rapi**, **deployment terukur**, dan **eksekusi cepat**.',
      cutoutPortrait: PORTFOLIO_MEDIA.portraits.closing,
    },
  },
};

/**
 * Resolves every `/portfolio/...` path to the user's real image (any name / any format, incl. .jfif)
 * from the generated manifest, and auto-derives `aspectHint` from the real image dimensions.
 */
function resolveDeep<T>(node: T): T {
  if (typeof node === 'string') {
    return (node.startsWith('/portfolio/') ? resolveAsset(node).src : node) as T;
  }
  if (Array.isArray(node)) {
    return node.map((item) => resolveDeep(item)) as unknown as T;
  }
  if (node && typeof node === 'object') {
    const source = node as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(source)) {
      out[key] = resolveDeep(value);
    }
    if (typeof source.src === 'string' && typeof source.aspectHint === 'string' && source.aspectHint !== 'contain') {
      const asset = resolveAsset(source.src);
      const hint = aspectHintFromSize(asset.w, asset.h);
      if (hint) out.aspectHint = hint;
    }
    if (
      typeof source.slug === 'string' &&
      out.mainThumbnail &&
      typeof source.liveUrl === 'string' &&
      source.liveUrl.startsWith('http')
    ) {
      const preview = PROJECT_PREVIEWS[source.slug];
      if (preview && preview.url === source.liveUrl) {
        (out.mainThumbnail as Record<string, unknown>).src = preview.src;
      }
    }
    return out as T;
  }
  return node;
}

export const PORTFOLIO_I18N: Record<PortfolioLang, PortfolioContent> = resolveDeep(PORTFOLIO_I18N_RAW);

export function getPortfolioData(lang: PortfolioLang = DEFAULT_LANG): PortfolioContent {
  return PORTFOLIO_I18N[lang] ?? PORTFOLIO_I18N.en;
}

export function getNavbarSections(lang: PortfolioLang = DEFAULT_LANG): NavSection[] {
  return getPortfolioData(lang).navbar;
}

// Default exports (English)
export const PORTFOLIO_DATA = PORTFOLIO_I18N.en;
export const NAVBAR_SECTIONS = PORTFOLIO_I18N.en.navbar;
