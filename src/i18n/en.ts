export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  url?: string;
  repo?: string;
}

export const en = {
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    education: 'Education',
    contact: 'Contact',
    toggle_menu: 'Toggle menu',
  },
  a11y: {
    skip_to_content: 'Skip to content',
  },
  hero: {
    name: 'Carlos Midwar',
    title: 'Systems Engineer · QA/DevOps · Full Stack Developer',
    tagline: 'Building scalable solutions with clean architecture and a passion for AI',
    cta_projects: 'View Projects',
    cta_contact: 'Contact Me',
    location: 'Arequipa, Peru',
  },
  cv: {
    download: 'Download CV',
  },
  about: {
    title: 'About Me',
    subtitle: 'Systems engineer driven by clean architecture and real-world impact',
    p1: 'Systems Engineering graduate from Universidad Nacional del Altiplano (UNAP), ranked in the top fifth of my class. I specialize in QA Engineering, DevOps automation, and full-stack development — with a deep interest in Artificial Intelligence and Computer Vision.',
    p2: 'I\'m a proactive problem solver who builds scalable, maintainable systems. Selected for an academic exchange at Pontificia Universidad Católica del Perú (PUCP), I bring rigorous engineering standards and a genuine passion for clean, well-tested code.',
    highlight_1: 'Clean Architecture',
    highlight_2: 'Test-Driven Development',
    highlight_3: 'AI & Computer Vision',
    highlight_4: 'Scalable Systems',
  },
  experience: {
    title: 'Experience',
    subtitle: 'A track record of delivering production-grade systems',
    jobs: [
      {
        role: 'QA Analyst / DevOps Engineer',
        company: 'Financial Sector',
        period: 'Jan 2026 – Present',
        bullets: [
          'Test standardization for "App Andes", achieving 80% code coverage on the banking core (C#, SQL Server)',
          'CI/CD pipelines with Jenkins, Appium, and Selenium',
          'Static analysis with SonarQube; coverage reporting with Kover (Kotlin/Java)',
          'Test plans for credit simulators using Pattern Mirroring and MockK',
        ],
      },
      {
        role: 'Full Stack Developer',
        company: 'QA Suite – QA Tools Platform',
        period: 'Apr 2026 – Present',
        bullets: [
          'Centralized platform for API testing, AI-assisted test data generation, SQL script comparison, and Corebank database alignment (C#, SQL Server)',
          'API Client for HTTP testing with collection management; Gemini API-powered test data generator',
          'Code Compare for differential SQL analysis and FHC release alignment; DEA/DST document extraction with multimodal AI',
          'NextAuth + JWT authentication against SQL Server; GitLab API integration for repository and branch management',
        ],
      },
      {
        role: 'Full Stack Developer & Founder',
        company: 'AcademiaFloow',
        period: 'Dec 2025 – Present',
        bullets: [
          'Multi-tenant SaaS platform for pre-university academies',
          'Spring Boot 4, Java 21, PostgreSQL, Angular 21',
          'QR attendance, exams, enrollment tracking, and LMS modules',
          'JWT, RBAC architecture with Hibernate Filters',
        ],
      },
      {
        role: 'Product Owner',
        company: 'SINEACE Accreditation System – UNAP',
        period: 'Aug – Dec 2025',
        bullets: [
          'File management system for SINEACE university accreditation process',
          'Supporting the Systems Engineering School at UNAP',
        ],
      },
      {
        role: 'Backend & Frontend Developer',
        company: 'UNAP Graduate Programs',
        period: 'Jul – Aug 2025',
        bullets: [
          'Attendance and payment management for graduate diploma programs',
          'System remains in production',
        ],
      },
      {
        role: 'Backend & Frontend Developer',
        company: 'Attendance System – Parada UNAP',
        period: 'May – Jul 2025',
        bullets: [
          'Dynamic QR code attendance system',
          'Zero errors during its full month in production',
        ],
      },
      {
        role: 'Product Owner',
        company: 'Academia Cokito',
        period: 'Dec 2024 – Mar 2025',
        bullets: [
          'Virtual classroom implementation serving 700+ users',
          'Course management, materials, students, and teacher modules',
        ],
      },
    ],
  },
  projects: {
    title: 'Projects',
    subtitle: 'Selected work that reflects my engineering standards',
    view_live: 'View live',
    source_code: 'Source code',
    preview_alt_suffix: 'preview',
    items: [
      {
        title: 'AcademiaFloow',
        description: 'Multi-tenant SaaS platform for pre-university academies. QR attendance, exams, LMS, and enrollment tracking. Built for scale and real academic operations.',
        tags: ['Spring Boot 4', 'Java 21', 'Angular 21', 'PostgreSQL', 'JWT', 'RBAC'],
        image: '/projects/academia-floow.png',
        imageWidth: 1890,
        imageHeight: 967,
        url: 'https://academiafloow.com',
      },
      {
        title: 'Islas Flotantes de los Uros',
        description: 'Production website for guided boat tours to the Uros floating islands on Lake Titicaca. Itineraries, pricing, gallery, and direct WhatsApp booking for a local tourism business in Puno.',
        tags: ['Astro', 'WhatsApp Booking', 'Tourism'],
        image: '/projects/islas-flotantes-uros.jpg',
        imageWidth: 1200,
        imageHeight: 513,
        url: 'https://islasflotantesuros.com',
      },
      {
        title: 'Vehicle Plate Detection',
        description: 'Thesis project using YOLOv8, CIELAB color space, and super-resolution to detect and classify vehicle plates. State-of-the-art computer vision pipeline.',
        tags: ['YOLOv8', 'Python', 'CIELAB', 'Super-Resolution', 'Deep Learning'],
      },
      {
        title: 'SINEACE Accreditation System',
        description: 'Document management platform supporting the official SINEACE accreditation process for the Systems Engineering School at UNAP.',
        tags: ['Spring Boot', 'Angular', 'PostgreSQL', 'Document Management'],
      },
      {
        title: 'QR Attendance System',
        description: 'Dynamic QR code-based attendance system deployed at UNAP. Operated for a full month in production with zero errors.',
        tags: ['Spring Boot', 'Angular', 'QR Codes', 'PostgreSQL'],
      },
    ] as ProjectItem[],
  },
  skills: {
    title: 'Skills',
    subtitle: 'Technologies I work with daily',
    groups: [
      {
        label: 'Backend',
        items: ['Spring Boot 4', 'Java 21', 'C#', 'Laravel', 'PostgreSQL', 'SQL Server', 'MySQL', 'SQLite'],
      },
      {
        label: 'Frontend',
        items: ['Angular 21', 'Next.js', 'React', 'Astro', 'Tailwind CSS', 'Bootstrap', 'GSAP'],
      },
      {
        label: 'DevOps & QA',
        items: ['Jenkins', 'Appium', 'Selenium', 'SonarQube', 'JUnit 5', 'CI/CD', 'Git / GitHub'],
      },
      {
        label: 'AI / ML',
        items: ['YOLOv8', 'Deep Learning', 'Computer Vision', 'CIELAB', 'Super-Resolution', 'Gemini API'],
      },
      {
        label: 'Languages',
        items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C#', 'Kotlin', 'C++', 'PHP', 'SQL'],
      },
    ],
  },
  education: {
    title: 'Education',
    subtitle: 'Academic foundation built for engineering excellence',
    degree: 'Systems Engineering',
    university: 'Universidad Nacional del Altiplano de Puno (UNAP)',
    period: '2021 – 2025',
    highlights: [
      'Top fifth of class',
      'QA Engineering specialization',
      'Thesis project (approved): Vehicle plate and characteristics detection with Computer Vision (YOLOv8)',
      'Selected for academic exchange at Pontificia Universidad Católica del Perú (PUCP)',
    ],
  },
  achievements: {
    title: 'Achievements',
    subtitle: 'Beyond the code',
    items: [
      { icon: '🏆', label: 'Graduated in the top fifth of my class — UNAP' },
      { icon: '🎓', label: 'Exchange student — PUCP' },
      { icon: '🎤', label: 'Speaker — Systems Engineering students' },
      { icon: '💡', label: 'Hackathon participant — KAMAN & INCUNALAB' },
      { icon: '🤝', label: 'Co-founder — AYNI DIGITAL volunteer program' },
      { icon: '⛰️', label: 'Volunteer — AMAUTAS MINEROS' },
      { icon: '🏓', label: 'National referee — Table Tennis' },
    ],
  },
  contact: {
    title: 'Contact',
    subtitle: 'Have a project in mind? Let\'s talk.',
    email: 'carlosmidwar6@gmail.com',
    phone: '+51 913 402 683',
    location: 'Arequipa, Peru',
    linkedin: 'https://www.linkedin.com/in/carlos-midwar-arque-mamani-996263337/',
    github: 'https://github.com/CARLOSARQU',
    email_label: 'Email',
    linkedin_label: 'LinkedIn',
    linkedin_desc: 'Connect on LinkedIn',
    github_label: 'GitHub',
    github_desc: 'Browse my repositories',
    copy_email: 'Copy',
    copied: 'Copied',
    copy_error: 'Copy failed',
  },
  footer: {
    copyright: 'Carlos Midwar. All rights reserved.',
  },
  lang_toggle: 'ES',
  lang_toggle_aria: 'Switch to Spanish',
};

export type Translations = typeof en;
