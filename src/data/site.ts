// Edita este archivo con tus datos personales antes de desplegar.
export const siteConfig = {
  name: "Miguel Ramirez",
  role: "Desarrollador Full-Stack Web & Mobile",
  tagline:
    "Desarrollo plataformas web y aplicaciones móviles de principio a fin que impulsan el crecimiento y la operación de negocios reales —con experiencia comprobada en salud digital, comercio B2B, gestión académica y agroindustria de exportación.",
  description:
    "Portafolio de desarrollo Full-Stack Web y Mobile: aplicaciones React Native/Expo, plataformas SSR en Nuxt y sistemas empresariales con Laravel, Supabase y Firebase.",
  location: "Mérida, Venezuela · Remoto",
  availability: "Disponible para proyectos y colaboraciones",
  email: "migueladr739@gmail.com",
  github: "https://github.com/M1gu3lclover",
  linkedin: "https://www.linkedin.com/in/miguel-ramirez-488115351",
  siteUrl: "https://m1gu3lclover.github.io",
} as const;

export const coreLanguages = [
  {
    id: "typescript",
    name: "TypeScript",
    context: "React Native · Expo · Astro · TDD",
    color: "#3178c6",
  },
  {
    id: "javascript",
    name: "JavaScript",
    context: "Nuxt.js · Vue · PWA · SSR",
    color: "#eab308",
  },
  {
    id: "php",
    name: "PHP",
    context: "Laravel · Blade · Sistemas web",
    color: "#8892bf",
  },
  {
    id: "sql",
    name: "SQL",
    context: "PostgreSQL (Supabase RLS) · MySQL",
    color: "#38bdf8",
  },
] as const;

export const skillGroups = [
  {
    title: "Lenguajes y Frontend / Mobile",
    items: [
      "TypeScript",
      "JavaScript",
      "PHP",
      "SQL",
      "React Native",
      "Expo",
      "Nuxt.js",
      "Vue.js",
      "Astro",
      "Blade",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Backend, Datos y Servicios",
    items: [
      "Laravel",
      "Supabase",
      "PostgreSQL",
      "Row Level Security (RLS)",
      "MySQL",
      "Firebase Cloud Messaging (FCM)",
      "Firebase Analytics",
      "Geolocalización y Rutas",
    ],
  },
  {
    title: "Arquitectura, Calidad y Gestión",
    items: [
      "PWA",
      "SSR",
      "SEO Técnico",
      "TDD",
      "Analítica Web",
      "Análisis de Datos",
      "Análisis de Procesos",
      "Gestión de Proyectos",
      "Liderazgo de Equipos",
      "Git",
      "GitHub Actions",
      "CI/CD",
    ],
  },
] as const;

export const workPrinciples = [
  {
    title: "Decisiones orientadas al contexto",
    description:
      "Elijo el stack según el problema real: SSR con Nuxt cuando el SEO B2B manda, Laravel cuando el plazo y la gestión tabular son prioridad, o arquitectura híbrida Supabase + Firebase en móvil.",
  },
  {
    title: "Impacto medible en negocio",
    description:
      "Cada caso documenta métricas concretas: posicionamiento orgánico en Top 5, tasas de conversión a clic y volumen transado en eventos reales.",
  },
  {
    title: "Confiabilidad desde el diseño",
    description:
      "Tipado estricto con TypeScript, pruebas automatizadas (TDD) en lógica crítica de salud y políticas de seguridad Row Level Security desde el inicio.",
  },
] as const;

export const education = [
  {
    degree: "Ingeniería en Informática",
    institution: 'Universidad Politécnica Territorial del Estado Mérida "Kléber Ramírez" (UPTM)',
    period: "2026 – Actual",
    details:
      "Cursando actualmente la prosecución para obtener el título de Ingeniero en Informática en Mérida, Venezuela.",
  },
  {
    degree: "T.S.U. en Informática",
    institution: 'Universidad Politécnica Territorial del Estado Mérida "Kléber Ramírez" (UPTM)',
    period: "2021 – 2025",
    details:
      "Técnico Superior Universitario en Informática, con base en ingeniería de software, bases de datos relacionales y visión gerencial de proyectos tecnológicos.",
  },
] as const;

export const courses = ["Analítica Web", "Análisis de Datos"] as const;

export const leadershipExperience = [
  {
    role: "Gerente General",
    organization: "The Clover Group",
    period: "2024 – 2025",
    highlights: [
      "Gestión de operaciones y estrategia comercial: liderazgo ejecutivo en administración de reservas, atención al público y coordinación de eventos masivos.",
      "Optimización de flujos de trabajo mediante procesos estandarizados para control de inventarios, mantenimiento de infraestructura y protocolos de seguridad.",
      "Toma de decisiones orientada a resultados analizando métricas de afluencia, rendimiento operativo y rentabilidad para mejorar rotación y costos.",
      "Coordinación interdisciplinaria con proveedores, logística integral y liderazgo de equipos de trabajo.",
    ],
  },
  {
    role: "Gestión de Clientes y Operaciones",
    organization: "The Clover Group",
    period: "2021 – 2024",
    highlights: [
      "Atención directa a clientes, gestión de reservas y resolución de incidencias en campo.",
      "Control logístico de inventarios, equipos e insumos operativos en coordinación con mantenimiento y logística.",
    ],
  },
] as const;

export const languages = [
  {
    name: "Español",
    level: "Nativo",
    details: "Comunicación profesional, documentación técnica y relación directa con clientes y equipos.",
  },
  {
    name: "Inglés",
    level: "A1 · Básico",
    details:
      "Comprensión básica de documentación técnica, mensajes de error y terminología de desarrollo, en mejora continua.",
  },
] as const;
