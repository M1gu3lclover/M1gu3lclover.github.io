---
title: "Plataforma de acompañamiento médico"
description: "Web + app PWA de adherencia farmacológica y telemetría para cuidadores de adultos mayores. React Native + Expo + Supabase + Firebase."
sector: "Salud"
role: "Desarrollador Full-Stack Mobile & Web"
year: "2025"
order: 1
stack: ["React Native", "Expo", "TypeScript", "Supabase", "Firebase"]
highlights: ["Top 3 en Google (pos. 3.2)", "37.3% CTR orgánico", "PWA + App móvil"]
confidential: true
diagram: "health-architecture"
---

## Contexto

Plataforma compuesta por sitio web y app móvil de **acompañamiento médico** para el seguimiento de adherencia farmacológica y telemetría en adultos mayores, dirigida a **cuidadores familiares**.

## Problema

Los cuidadores de adultos mayores no tenían una herramienta para:

- Registrar y monitorear la toma de medicación (adherencia farmacológica).
- Recibir alertas cuando una dosis se atrasa o se omite.
- Registrar datos de telemetría (signos vitales) y compartirlos con el equipo médico.
- Mantener un historial continuo entre consultas.

El seguimiento dependía de la memoria del cuidador y llamadas telefónicas, sin trazabilidad.

## Mi rol

Desarrollo de la app móvil y la web. Implementé el módulo de registro de medicación, el sistema de notificaciones, la telemetría y el panel del cuidador.

## Decisiones técnicas

- **Stack:** React Native + Expo + TypeScript, con backend dual: Supabase (Postgres, Storage, Auth) + Firebase (Cloud Messaging, Analytics).
- **Por qué Supabase + Firebase juntos:** Opté por una arquitectura híbrida donde Supabase gestiona toda la capa de datos y seguridad —Postgres relacional para el historial de medicación, Storage para documentos médicos y Row Level Security para aislar accesos según el rol— mientras que Firebase cubre la mensajería push (Cloud Messaging) y telemetría (Analytics), evitando construir desde cero servicios móviles críticos.
- **PWA:** Habilité la arquitectura PWA para ofrecer una experiencia similar a una app nativa directamente desde el navegador, eliminando fricciones de instalación y reduciendo el consumo de recursos; algo crítico en este contexto porque gran parte de los cuidadores opera desde dispositivos de gama media o baja.
- **Notificaciones:** Alertas en tiempo real con Firebase Cloud Messaging: notifica al cuidador minutos antes de cada toma y envía un recordatorio automático de seguimiento si no se confirma a tiempo.
- **TypeScript + TDD:** Implementé TypeScript de extremo a extremo para garantizar integridad en los modelos de dominio médico (paciente, medicación y telemetría) y TDD para blindar mediante pruebas automatizadas la lógica central de adherencia terapéutica (cálculo de cumplimiento y detección de omisiones), minimizando regresiones en funciones críticas para la salud.
- **Alternativas descartadas:** Descarté usar solo Supabase para notificaciones por las restricciones de permisos en Android 13+ (donde Firebase Cloud Messaging garantiza entrega confiable) y descarté programar por separado en lenguajes nativos de iOS y Android, ya que React Native me permitió desarrollar y mantener ambas plataformas en conjunto.

## Resultado

- App desplegada como PWA accesible desde cualquier navegador.
- Adopción y posicionamiento: durante su ventana inicial de 3 meses, el sitio web/PWA logró posicionarse en el Top 3 de Google (posición media 3.2) con una tasa de conversión a clic (CTR) del 37.3%.
- Confiabilidad operativa: digitalizó el seguimiento terapéutico de los pacientes, brindando trazabilidad en tiempo real sobre cada toma y alertando ante omisiones antes de que afecten el tratamiento.

## Qué haría diferente

Añadiría soporte offline-first con sincronización automática para registrar dosis y lecturas sin conexión en zonas con señal inestable, junto con reportes exportables en PDF para facilitar el intercambio de información durante las consultas médicas.
