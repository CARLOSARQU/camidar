import type { Translations } from './en';

export const es: Translations = {
  nav: {
    about: 'Sobre mí',
    experience: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Habilidades',
    education: 'Educación',
    contact: 'Contacto',
    toggle_menu: 'Alternar menú',
  },
  a11y: {
    skip_to_content: 'Saltar al contenido',
  },
  hero: {
    name: 'Carlos Midwar',
    title: 'Ingeniero de Sistemas · QA/DevOps · Desarrollador Full Stack',
    tagline: 'Construyendo soluciones escalables con arquitectura limpia y pasión por la IA',
    cta_projects: 'Ver Proyectos',
    cta_contact: 'Contáctame',
    location: 'Arequipa, Perú',
  },
  cv: {
    download: 'Descargar CV',
  },
  about: {
    title: 'Sobre Mí',
    subtitle: 'Ingeniero de sistemas orientado a la arquitectura limpia y el impacto real',
    p1: 'Egresado de Ingeniería de Sistemas de la Universidad Nacional del Altiplano (UNAP), en el quinto superior de la carrera. Me especializo en QA Engineering, automatización DevOps y desarrollo full-stack, con gran interés en Inteligencia Artificial y Visión por Computadora.',
    p2: 'Soy un solucionador de problemas proactivo que construye sistemas escalables y mantenibles. Seleccionado para intercambio académico en la Pontificia Universidad Católica del Perú (PUCP), aplico estándares de ingeniería rigurosos y una genuina pasión por el código limpio y bien testeado.',
    highlight_1: 'Arquitectura Limpia',
    highlight_2: 'Desarrollo Guiado por Tests',
    highlight_3: 'IA & Visión por Computadora',
    highlight_4: 'Sistemas Escalables',
  },
  experience: {
    title: 'Experiencia',
    subtitle: 'Historial de entrega de sistemas de nivel productivo',
    jobs: [
      {
        role: 'Analista QA / Ingeniero DevOps',
        company: 'Sector Financiero',
        period: 'Ene 2026 – Presente',
        bullets: [
          'Estandarización de pruebas para "App Andes", logrando 80% de cobertura de código en el core bancario (C#, SQL Server)',
          'Pipelines CI/CD con Jenkins, Appium y Selenium',
          'Análisis estático con SonarQube; reporte de cobertura con Kover (Kotlin/Java)',
          'Planes de prueba para simuladores de crédito usando Pattern Mirroring y MockK',
        ],
      },
      {
        role: 'Desarrollador Full Stack',
        company: 'QA Suite – Plataforma de Herramientas para QA',
        period: 'Abr 2026 – Presente',
        bullets: [
          'Plataforma centralizada para testing de APIs, generación de datos con IA, comparación de scripts SQL y alineación de bases de datos del Corebank (C#, SQL Server)',
          'API Client para pruebas HTTP con gestión de colecciones; generador de datos con Gemini API',
          'Code Compare para análisis diferencial de SQL y alineación de releases FHC; extracción de documentos DEA/DST con IA multimodal',
          'Autenticación NextAuth + JWT contra SQL Server; integración con GitLab API para gestión de repositorios y ramas',
        ],
      },
      {
        role: 'Desarrollador Full Stack & Fundador',
        company: 'AcademiaFloow',
        period: 'Dic 2025 – Presente',
        bullets: [
          'Plataforma SaaS multi-tenant para academias pre-universitarias',
          'Spring Boot 4, Java 21, PostgreSQL, Angular 21',
          'Asistencia QR, exámenes, matrícula y módulos LMS',
          'Arquitectura JWT, RBAC con Hibernate Filters',
        ],
      },
      {
        role: 'Product Owner',
        company: 'Sistema de Acreditación SINEACE – UNAP',
        period: 'Ago – Dic 2025',
        bullets: [
          'Sistema de gestión documental para el proceso de acreditación SINEACE',
          'Soporte a la Escuela de Ingeniería de Sistemas de la UNAP',
        ],
      },
      {
        role: 'Desarrollador Backend & Frontend',
        company: 'Programas de Posgrado UNAP',
        period: 'Jul – Ago 2025',
        bullets: [
          'Gestión de asistencia y pagos para diplomados de posgrado',
          'Sistema actualmente en producción',
        ],
      },
      {
        role: 'Desarrollador Backend & Frontend',
        company: 'Sistema de Asistencia – Parada UNAP',
        period: 'May – Jul 2025',
        bullets: [
          'Sistema de asistencia con códigos QR dinámicos',
          'Cero errores durante su mes completo en producción',
        ],
      },
      {
        role: 'Product Owner',
        company: 'Academia Cokito',
        period: 'Dic 2024 – Mar 2025',
        bullets: [
          'Implementación de aula virtual con más de 700 usuarios',
          'Módulos de cursos, materiales, estudiantes y docentes',
        ],
      },
    ],
  },
  projects: {
    title: 'Proyectos',
    subtitle: 'Trabajo seleccionado que refleja mis estándares de ingeniería',
    view_live: 'Ver demo',
    source_code: 'Código fuente',
    preview_alt_suffix: 'vista previa',
    items: [
      {
        title: 'AcademiaFloow',
        description: 'Plataforma SaaS multi-tenant para academias pre-universitarias. Asistencia QR, exámenes, LMS y control de matrículas. Construida para escala y operaciones académicas reales.',
        tags: ['Spring Boot 4', 'Java 21', 'Angular 21', 'PostgreSQL', 'JWT', 'RBAC'],
        image: '/projects/academia-floow.png',
        imageWidth: 1890,
        imageHeight: 967,
        url: 'https://academiafloow.com',
      },
      {
        title: 'Islas Flotantes de los Uros',
        description: 'Sitio web en producción para tours guiados a las islas flotantes de los Uros en el lago Titicaca. Itinerarios, precios, galería y reservas directas por WhatsApp para un emprendimiento turístico de Puno.',
        tags: ['Astro', 'Reservas por WhatsApp', 'Turismo'],
        image: '/projects/islas-flotantes-uros.jpg',
        imageWidth: 1200,
        imageHeight: 513,
        url: 'https://islasflotantesuros.com',
      },
      {
        title: 'Detección de Placas Vehiculares',
        description: 'Proyecto de tesis usando YOLOv8, espacio de color CIELAB y súper-resolución para detectar y clasificar placas vehiculares. Pipeline de visión por computadora de última generación.',
        tags: ['YOLOv8', 'Python', 'CIELAB', 'Súper-Resolución', 'Deep Learning'],
      },
      {
        title: 'Sistema de Acreditación SINEACE',
        description: 'Plataforma de gestión documental que apoya el proceso oficial de acreditación SINEACE para la Escuela de Ingeniería de Sistemas de la UNAP.',
        tags: ['Spring Boot', 'Angular', 'PostgreSQL', 'Gestión Documental'],
      },
      {
        title: 'Sistema de Asistencia QR',
        description: 'Sistema de asistencia basado en códigos QR dinámicos desplegado en la UNAP. Operó durante un mes completo en producción sin errores.',
        tags: ['Spring Boot', 'Angular', 'Códigos QR', 'PostgreSQL'],
      },
    ],
  },
  skills: {
    title: 'Habilidades',
    subtitle: 'Tecnologías con las que trabajo a diario',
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
        label: 'IA / ML',
        items: ['YOLOv8', 'Deep Learning', 'Visión por Computadora', 'CIELAB', 'Súper-Resolución', 'Gemini API'],
      },
      {
        label: 'Lenguajes',
        items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C#', 'Kotlin', 'C++', 'PHP', 'SQL'],
      },
    ],
  },
  education: {
    title: 'Educación',
    subtitle: 'Base académica construida para la excelencia en ingeniería',
    degree: 'Ingeniería de Sistemas',
    university: 'Universidad Nacional del Altiplano de Puno (UNAP)',
    period: '2021 – 2025',
    highlights: [
      'Quinto superior de la carrera',
      'Especialización en QA Engineering',
      'Proyecto de tesis (aprobado): Detección de placas vehiculares y características con Visión por Computadora (YOLOv8)',
      'Seleccionado para intercambio académico en la Pontificia Universidad Católica del Perú (PUCP)',
    ],
  },
  achievements: {
    title: 'Logros',
    subtitle: 'Más allá del código',
    items: [
      { icon: '🏆', label: 'Quinto superior de la carrera — UNAP' },
      { icon: '🎓', label: 'Estudiante de intercambio — PUCP' },
      { icon: '🎤', label: 'Ponente — estudiantes de Ingeniería de Sistemas' },
      { icon: '💡', label: 'Participante en hackathon — KAMAN & INCUNALAB' },
      { icon: '🤝', label: 'Co-fundador — programa voluntario AYNI DIGITAL' },
      { icon: '⛰️', label: 'Voluntariado — AMAUTAS MINEROS' },
      { icon: '🏓', label: 'Árbitro nacional — Tenis de Mesa' },
    ],
  },
  contact: {
    title: 'Contacto',
    subtitle: '¿Tienes un proyecto en mente? Hablemos.',
    email: 'carlosmidwar6@gmail.com',
    phone: '+51 913 402 683',
    location: 'Arequipa, Perú',
    linkedin: 'https://www.linkedin.com/in/carlos-midwar-arque-mamani-996263337/',
    github: 'https://github.com/CARLOSARQU',
    email_label: 'Correo',
    linkedin_label: 'LinkedIn',
    linkedin_desc: 'Conecta en LinkedIn',
    github_label: 'GitHub',
    github_desc: 'Explora mis repositorios',
    copy_email: 'Copiar',
    copied: 'Copiado',
    copy_error: 'No se pudo copiar',
  },
  footer: {
    copyright: 'Carlos Midwar. Todos los derechos reservados.',
  },
  lang_toggle: 'EN',
  lang_toggle_aria: 'Cambiar a inglés',
};
