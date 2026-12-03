---
title: "Rueda de Negocios de Cacao — ULA / FAO"
description: "Plataforma web para gestionar la Rueda de Negocios de Cacao 2025 en Mérida, Venezuela. 150 participantes, 42 citas bilaterales, USD 12M en intención de compra."
sector: "Agro / Comercio"
role: "Desarrollador Full-Stack"
year: "2025"
order: 2
stack: ["Laravel", "Bootstrap", "MySQL"]
highlights: ["USD 12M en intención de compra", "150 participantes", "42 citas bilaterales + 15 virtuales"]
confidential: false
diagram: "cacao-trade"
---

## Contexto

Plataforma web para la **Rueda de Negocios de Cacao 2025**, organizada por la Universidad de los Andes (ULA) y la FAO en el marco del 4º Congreso del Cacao Venezolano y su Industria, en Mérida, Venezuela.

## Problema

Coordinar **150 actores del sector** (productores, compradores nacionales e internacionales, inversionistas) y gestionar **42 encuentros bilaterales y 15 reuniones virtuales** requería una plataforma con:

- Inscripción y perfil de participantes.
- Agenda de citas 1:1 con disponibilidad en tiempo real.
- Módulo para compradores internacionales con acceso remoto.
- Dashboard para el equipo organizador.

Antes, la coordinación se hacía de forma manual mediante correos electrónicos y hojas de cálculo.

## Mi rol

Desarrollo full-stack de la plataforma con Laravel. Implementé el módulo de citas, el sistema de inscripción y el panel de administración.

## Decisiones técnicas

- **Stack:** Laravel + Bootstrap + MySQL, alojado en Bluehost.
- **Por qué Laravel:** Elegí Laravel porque era la tecnología que dominábamos tanto yo como el resto del equipo en ese momento, y por su arquitectura robusta para manejar seguridad, base de datos y rutas de forma ordenada; en una rueda de negocios la estabilidad y la rapidez de entrega eran clave.
- **Bootstrap:** Elegí Bootstrap en el frontend porque necesitábamos garantizar responsividad y velocidad de implementación mediante componentes ya probados, priorizando la entrega funcional sobre un diseño a medida debido a que el evento tenía fecha fija.
- **Bluehost:** Usé Bluehost para el alojamiento porque ofrecía un despliegue rápido y sencillo mediante panel de control, sin necesidad de configurar o mantener servidores complejos ni flujos automáticos; al ser un evento de duración limitada, era la alternativa más ágil y rentable.
- **Alternativas descartadas:** Evalué separar el proyecto con React y una API independiente, pero los plazos eran ajustados y el sistema se centraba en gestión de datos y formularios; resolver todo con Laravel y Blade en un solo proyecto evitó duplicar esfuerzos y nos permitió entregar a tiempo.

## Resultado

- 150 participantes registrados.
- 42 encuentros bilaterales concretados.
- 15 reuniones virtuales con compradores internacionales.
- **1.000 toneladas de cacao transadas** (volumen preliminar).
- **USD 12 millones en intención de compra.**

## Qué haría diferente

Implementaría un sistema de recomendación inteligente (matching sugerido) para que, en lugar de que cada usuario tenga que explorar manualmente todo el directorio, la plataforma le sugiera de inmediato los productores o compradores más afines según tipo de cacao, volumen y destino. Además, migraría el alojamiento hacia un servidor en la nube (VPS o Render) en lugar de hosting compartido, asegurando mayor velocidad y estabilidad.
