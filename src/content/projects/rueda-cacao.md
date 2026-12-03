---
title: "Rueda de Negocios de Cacao — ULA / FAO"
description: "Plataforma web para gestionar la Rueda de Negocios de Cacao 2025 organizada por la ULA con auspicio de la FAO. 150 participantes, 57 reuniones con 6 países, 32 con intención de negocios y 10 para convenios."
sector: "Agro / Comercio"
role: "Desarrollador Full-Stack"
year: "2025"
order: 2
stack: ["Laravel", "PHP", "Blade", "Bootstrap", "MySQL"]
highlights: ["57 reuniones (42 presenciales · 15 virtuales)", "32 con intención de negocios · 10 convenios", "150 participantes · 6 países"]
confidential: false
diagram: "cacao-trade"
---

## Contexto

Plataforma web para la **Rueda de Negocios de Cacao 2025**, organizada por la **Universidad de Los Andes (ULA)** con el auspicio de la **Organización de las Naciones Unidas para la Alimentación y la Agricultura (FAO)** en Mérida, Venezuela. El encuentro reunió a **150 participantes** de distintas regiones del país —productores, asociaciones de productores, empresas, procesadoras y exportadores— junto con compradores internacionales de **6 países**: Noruega, Dinamarca, Bélgica, España, Estados Unidos y el Reino Unido.

## Problema

Coordinar **150 actores del sector cacaotero** y gestionar **57 reuniones bilaterales** (42 presenciales en sede y 15 virtuales con compradores internacionales) requería una plataforma confiable para:

- Registrar y validar perfiles diferenciados según rol (productor, asociación, empresa/procesadora, exportador y comprador internacional).
- Gestionar una agenda de citas 1:1 en tiempo real evitando choques de horario entre bloques presenciales y remotos.
- Habilitar acceso remoto para compradores conectados desde Europa y Estados Unidos.
- Proveer un panel administrativo para que el equipo organizador hiciera seguimiento del estado y los resultados de cada encuentro.

Antes, la coordinación de eventos similares dependía de correos electrónicos y hojas de cálculo manuales, sin control centralizado de disponibilidad ni trazabilidad posterior.

## Mi rol

Desarrollo full-stack de la plataforma en **Laravel**: diseñé el modelo relacional en MySQL, implementé el flujo de inscripción y directorio de participantes, construí el módulo de agenda 1:1 presencial/virtual y desarrollé el panel de administración y seguimiento para los organizadores.

## Cómo se utilizó cada tecnología

- **Laravel (PHP):** actuó como núcleo backend bajo arquitectura MVC. Usé **Eloquent ORM** y migraciones versionadas para modelar participantes, franjas horarias y citas; **Form Requests** para validar inscripciones y reglas de negocio en servidor; **middlewares y políticas de autorización** para aislar vistas de participantes y administradores; y protección **CSRF** nativa en todos los formularios.
- **Blade:** gestionó la capa de renderizado en servidor mediante layouts base, componentes reutilizables y vistas parciales para el directorio de ofertas, el calendario de citas y las tablas de control del panel organizador, evitando la latencia y complejidad de mantener una SPA separada.
- **Bootstrap:** estructuró la interfaz responsiva con su sistema de grilla, tarjetas, modales de confirmación y tablas adaptables, garantizando usabilidad inmediata tanto desde teléfonos móviles en la sede del evento como desde computadoras de compradores internacionales.
- **MySQL:** almacenó de forma relacional e íntegra los 150 perfiles de actores, la matriz de disponibilidad horaria, las 57 reuniones (presenciales y virtuales) y el registro de seguimiento de acuerdos (intención de negocios o establecimiento de convenios) sin inconsistencias ni reservas duplicadas.
- **Bluehost:** permitió desplegar rápidamente el entorno PHP + MySQL mediante panel de control estándar, resultando una solución ágil, estable y rentable para la ventana operativa de un evento con fecha fija.
- **Alternativas descartadas:** evalué separar el sistema en un frontend React con API REST independiente, pero los tiempos de entrega eran ajustados y el núcleo del problema era gestión relacional y formularios transaccionales; consolidar todo en Laravel + Blade evitó duplicar validaciones y nos permitió llegar a producción antes del evento.

## Resultado

Según el balance oficial difundido por el Rectorado de la ULA (`@BONUCCIMARIO` / YouTube: *MARIO BONUCCI*):

- **150 participantes** registrados de distintas regiones de Venezuela (productores, asociaciones de productores, empresas, procesadoras y exportadores).
- **57 reuniones ejecutadas:** **42 reuniones presenciales** y **15 reuniones virtuales**.
- **6 países representados:** Noruega, Dinamarca, Bélgica, España, Estados Unidos y el Reino Unido.
- **32 reuniones con intención de negocios.**
- **10 reuniones orientadas al establecimiento de convenios.**
- Generación de **capital relacional** clave en vínculos comerciales e institucionales para la cadena del cacao venezolano.

## Qué haría diferente

Implementaría un sistema de recomendación inteligente (matching sugerido) para que, en lugar de explorar manualmente todo el directorio, cada participante reciba sugerencias automáticas según tipo de cacao, volumen y mercado destino. Además, migraría el alojamiento hacia infraestructura cloud (VPS o PaaS) con despliegue automatizado y observabilidad en tiempo real.
