---
title: "Plataforma de acompañamiento médico"
description: "Web + app PWA en desarrollo activo de adherencia farmacológica, telemetría, geolocalización y manejo de rutas para acompañamiento médico. React Native + Expo + Supabase + Firebase."
sector: "Salud"
role: "Desarrollador Full-Stack Mobile & Web"
year: "2025 — Actualidad"
order: 1
stack: ["React Native", "Expo", "TypeScript", "Geolocalización y Rutas", "Supabase", "Firebase"]
highlights: ["Proyecto actual en producción", "Top 3 en Google (pos. 3.2) · 37.3% CTR", "PWA + Geolocalización y Rutas"]
confidential: true
diagram: "health-architecture"
---

## Contexto

Plataforma compuesta por sitio web y app móvil de **acompañamiento médico** —**proyecto en el que trabajo actualmente** en evolución continua— orientada al seguimiento de adherencia farmacológica, telemetría, geolocalización y manejo de rutas en la atención de adultos mayores y apoyo a **cuidadores familiares**.

## Problema

Los cuidadores y equipos de acompañamiento de adultos mayores no tenían una herramienta unificada para:

- Registrar y monitorear la toma de medicación (adherencia farmacológica).
- Recibir alertas cuando una dosis se atrasa o se omite.
- Registrar datos de telemetría (signos vitales) y compartirlos con el equipo médico.
- Contar con **geolocalización y manejo de rutas** para ubicar visitas, traslados y recorridos de acompañamiento con orden y trazabilidad.
- Mantener un historial continuo entre consultas.

El seguimiento dependía de la memoria del cuidador, llamadas telefónicas y coordinación informal sin trazabilidad.

## Mi rol

Actualmente participo en el desarrollo continuo de la aplicación móvil y la plataforma web. Implemento y evoluciono el módulo de registro de medicación, el sistema de notificaciones, la telemetría, el módulo de **geolocalización y manejo de rutas** y el panel del cuidador.

## Decisiones técnicas

- **Stack:** React Native + Expo + TypeScript, con backend dual: Supabase (Postgres, Storage, Auth) + Firebase (Cloud Messaging, Analytics).
- **Geolocalización y manejo de rutas:** Integré servicios de ubicación y gestión de rutas dentro de React Native + Expo —manejando permisos en dispositivo, captura de coordenadas y organización de trayectos/paradas— sincronizados con la base de datos relacional en Supabase para respaldar el seguimiento de visitas y traslados en tiempo real.
- **Por qué Supabase + Firebase juntos:** Opté por una arquitectura híbrida donde Supabase gestiona toda la capa de datos y seguridad —Postgres relacional para el historial de medicación y rutas, Storage para documentos médicos y Row Level Security para aislar accesos según el rol— mientras que Firebase cubre la mensajería push (Cloud Messaging) y telemetría (Analytics), evitando construir desde cero servicios móviles críticos.
- **PWA:** Habilité la arquitectura PWA para ofrecer una experiencia similar a una app nativa directamente desde el navegador, eliminando fricciones de instalación y reduciendo el consumo de recursos; algo crítico en este contexto porque gran parte de los cuidadores opera desde dispositivos de gama media o baja.
- **Notificaciones:** Alertas en tiempo real con Firebase Cloud Messaging: notifica al cuidador minutos antes de cada toma y envía un recordatorio automático de seguimiento si no se confirma a tiempo.
- **TypeScript + TDD:** Implementé TypeScript de extremo a extremo para garantizar integridad en los modelos de dominio médico (paciente, medicación, telemetría y rutas) y TDD para blindar mediante pruebas automatizadas la lógica central de adherencia terapéutica (cálculo de cumplimiento y detección de omisiones), minimizando regresiones en funciones críticas para la salud.
- **Alternativas descartadas:** Descarté usar solo Supabase para notificaciones por las restricciones de permisos en Android 13+ (donde Firebase Cloud Messaging garantiza entrega confiable) y descarté programar por separado en lenguajes nativos de iOS y Android, ya que React Native me permitió desarrollar y mantener ambas plataformas en conjunto.

## Resultado

- Proyecto activo en producción y mejora continua, desplegado como app móvil y PWA accesible desde cualquier navegador.
- Adopción y posicionamiento: durante su ventana inicial de 3 meses, el sitio web/PWA logró posicionarse en el Top 3 de Google (posición media 3.2) con una tasa de conversión a clic (CTR) del 37.3%.
- Confiabilidad operativa: digitalizó el seguimiento terapéutico y la logística de rutas de acompañamiento, brindando trazabilidad en tiempo real sobre tomas y recorridos.

## Qué haría diferente

Seguiría ampliando el soporte offline-first con sincronización automática para registrar dosis, lecturas y puntos de ruta sin conexión en zonas con señal inestable, junto con reportes exportables en PDF para facilitar el intercambio de información durante las consultas médicas.
