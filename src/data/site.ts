// Edita este archivo con tus datos personales antes de desplegar.
export const siteConfig = {
  name: "Miguel Ramirez",
  role: "Desarrollador Full-Stack Web & Mobile",
  tagline:
    "Desarrollo plataformas web y aplicaciones móviles de principio a fin que impulsan el crecimiento y la operación de negocios reales —con experiencia comprobada en salud digital, comercio B2B, gestión académica y agroindustria de exportación.",
  description:
    "Portafolio de desarrollo Full-Stack Web y Mobile: aplicaciones React Native/Expo, plataformas SSR en Nuxt y sistemas empresariales con Laravel, Supabase y Firebase.",
  location: "Venezuela · Remoto",
  availability: "Disponible para proyectos y colaboraciones",
  email: "migueladr739@gmail.com",
  github: "https://github.com/M1gu3lclover",
  linkedin: "https://www.linkedin.com/in/miguel-ramirez-488115351",
  siteUrl: "https://m1gu3lclover.github.io",
} as const;

export const coreLanguages = [
  {
    name: "TypeScript",
    context: "React Native · Expo · Astro · TDD",
    color: "#3178c6",
  },
  {
    name: "JavaScript",
    context: "Nuxt.js · Vue · PWA · SSR",
    color: "#eab308",
  },
  {
    name: "PHP",
    context: "Laravel · Blade · Sistemas web",
    color: "#8892bf",
  },
  {
    name: "SQL",
    context: "PostgreSQL (Supabase RLS) · MySQL",
    color: "#38bdf8",
  },
] as const;

export const skillGroups = [
  {
    title: "Frontend & Mobile",
    items: ["React Native", "Expo", "Nuxt.js", "Vue", "Astro", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend & Datos",
    items: ["Supabase (Postgres, RLS, Storage, Auth)", "Firebase (FCM, Analytics)", "Laravel", "MySQL"],
  },
  {
    title: "Arquitectura & Calidad",
    items: ["PWA", "SSR & SEO técnico", "TDD", "Diseño de producto end-to-end", "CI/CD con GitHub Actions"],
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
