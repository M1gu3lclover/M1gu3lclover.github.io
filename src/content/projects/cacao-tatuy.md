---
title: "Cacao Tatuy — Sitio web corporativo"
description: "Web informativa para una marca de Cacao Criollo Fino y Extrafino del Sur del Lago de Venezuela. Enfoque en exportación, trazabilidad y posicionamiento de marca."
sector: "Agro / Marca"
role: "Desarrollador Full-Stack & Diseño UI"
year: "2025"
order: 3
stack: ["Nuxt.js", "Supabase", "Tailwind CSS"]
highlights: ["Posición media 4.9 en Google", "12.6% CTR orgánico", "Captación B2B internacional"]
confidential: false
liveUrl: "https://cacaotatuy.com"
diagram: "cacao-brand"
---

## Contexto

Sitio web corporativo para **Cacao Tatuy**, marca de Cacao Criollo Fino y Extrafino del Sur del Lago de Venezuela. Producto 100% puro, orgánico y con calidad de exportación en presentaciones de cacao en grano y licor de cacao.

## Problema

La marca no tenía presencia web propia. Dependía de redes sociales para comunicar su propuesta de valor (trazabilidad, certificaciones orgánicas, proceso artesanal) y no había un canal directo para captar leads de **chefs, chocolateros y distribuidores** internacionales.

## Mi rol

Responsable del ciclo completo de desarrollo (end-to-end) para [cacaotatuy.com](https://cacaotatuy.com), abarcando arquitectura de información, diseño UI y maquetación. Desarrollé el frontend con Nuxt para optimizar rendimiento y experiencia de usuario, integré Supabase como backend y base de datos, y gestioné la puesta en producción del sitio.

## Decisiones técnicas

- **Stack:** Nuxt.js + Supabase (Auth, Database y Storage) + Tailwind CSS.
- **Por qué Nuxt:** Elegí Nuxt porque el sitio necesitaba renderizado del lado del servidor (SSR) para lograr un posicionamiento SEO sólido en Google —clave para aparecer en búsquedas comerciales como "cacao criollo Venezuela exportación"—; además, la fluidez de desarrollo con Vue me permitió construir y entregar el proyecto mucho más rápido que con React.
- **Supabase:** Opté por Supabase para centralizar toda la infraestructura backend: Postgres para gestionar los leads generados desde los formularios, Storage para servir las imágenes de catálogo y Auth preparado para futuros portales de clientes; todo gestionado en una única plataforma sin carga operativa de servidores.
- **SEO:** Meta tags dinámicos con `@nuxtjs/seo`, estructura semántica, imágenes optimizadas y datos de localización (Sur del Lago) para SEO local.
- **Formulario de contacto:** Formulario con validación que guarda leads en Supabase Postgres, pensado para cotizaciones B2B: el flujo es "solicitar información → cotización → contrato", no e-commerce.
- **Alternativas descartadas:** Descarté integrar un gestor de contenidos externo (CMS) porque el contenido del sitio no cambiaba con frecuencia; manejar la información directamente en Nuxt fue más simple, rápido y fácil de mantener.

## Resultado

- Presencia web propia con posicionamiento claro: **cacao criollo fino + exportación + trazabilidad**.
- Canal directo de contacto para compradores profesionales.
- Posicionamiento SEO temprano: en sus primeros 3 meses en producción, el sitio alcanzó una posición promedio de 4.9 en Google y un CTR orgánico del 12.6% (143 impresiones y 18 clics directos en búsquedas de nicho).
- **Punto de referencia comercial:** se consolidó como la carta de presentación digital oficial de [cacaotatuy.com](https://cacaotatuy.com) para compradores internacionales, centralizando el catálogo y la captación de contactos (leads) de exportación.

## Qué haría diferente

Incorporaría un módulo de contenidos educativos (blog estructurado con rutas dinámicas en Nuxt) centrado en la trazabilidad y el proceso de beneficio (fermentación, secado y la Danza Sagrada ancestral). De esta forma, escalaría la estrategia SEO hacia palabras clave de cola larga (long-tail) y aportaría argumentos técnicos y culturales para diferenciar el cacao criollo del forastero ante importadores.
