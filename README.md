# Portafolio Técnico — Astro

Portafolio personal construido con **Astro** y Content Collections tipadas para presentar casos de estudio técnicos con contexto, decisiones de arquitectura, alternativas descartadas y métricas reales en producción.

## Estructura del proyecto

```text
├── .github/workflows/deploy.yml   # Despliegue automático a GitHub Pages
├── public/                        # Favicon y robots.txt
├── src/
│   ├── components/                # Nav, Footer, ProjectCard, ProjectDiagram
│   ├── content/projects/          # Casos de estudio en Markdown
│   ├── content.config.ts          # Esquema Zod de la colección projects
│   ├── data/site.ts               # Datos personales, stack y contacto
│   ├── layouts/BaseLayout.astro   # Layout base, SEO, Open Graph y JSON-LD
│   ├── pages/                     # Inicio, /projects, /projects/[slug], /about, 404, sitemap
│   └── styles/global.css          # Estilos con tokens adaptables dark/light
└── astro.config.mjs
```

## Personalización antes de publicar

1. Edita [`src/data/site.ts`](src/data/site.ts) con tu nombre real, correo, enlace de LinkedIn y URL final.
2. Verifica [`astro.config.mjs`](astro.config.mjs) y [`public/robots.txt`](public/robots.txt) si publicas bajo un dominio propio o una subruta de GitHub Pages (`base`).

## Cómo agregar un nuevo proyecto

Crea un archivo `.md` dentro de `src/content/projects/` siguiendo el esquema definido en `src/content.config.ts` (`title`, `description`, `sector`, `role`, `year`, `order`, `stack`, `highlights`, `confidential`, `liveUrl`, `repoLink`, `diagram`).

## Comandos disponibles

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala dependencias |
| `npm run dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run build` | Genera el sitio estático de producción en `dist/` |
| `npm run preview` | Previsualiza el build generado |
