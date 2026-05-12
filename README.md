# Reporto - App de Informes Técnicos Comerciales

**Reporto** es la conceptualización de una plataforma (Aplicación móvil PWA + Backend IA) diseñada para facilitar la generación de informes técnicos comerciales in situ en el sector metalúrgico.

En lugar de teclear datos, los técnicos toman fotos y dictan notas de voz. El sistema, impulsado por Agentes de Inteligencia Artificial (bajo el paradigma de *Harness Engineering* y *SPEC Driven Design*), procesa esta información bruta para estructurarla automáticamente en presupuestos, listas de materiales, y partes de horas, generando un informe en PDF final.

## 📚 Documentación del Proyecto

Toda la conceptualización, especificaciones y diseño del sistema se encuentra en la carpeta `docs/`. Te invitamos a leer los documentos en el siguiente orden:

1. **[Product Requirements Document (PRD)](./docs/PRD.md)**: Visión del producto, perfiles de usuario y casos de uso detallados.
2. **[Arquitectura del Sistema](./docs/ARCHITECTURE.md)**: Diagramas de alto nivel, flujo de la información y stack tecnológico sugerido (PWA + FastAPI + LLMs).
3. **[Modelo de Datos y Esquemas JSON](./docs/DATA_MODEL.md)**: Estructuras de datos clave (Entidades, Relaciones) y cómo se fuerza a la IA a devolver información estructurada mediante *Prompt Engineering*.

## 🛠️ Estado del Proyecto

Actualmente, el proyecto se encuentra en la **Fase de Ideación y Especificación Técnica**. Aún no se ha desarrollado código fuente para el frontend ni el backend. La documentación actual sirve como plano arquitectónico para el futuro equipo de desarrollo o agentes de IA codificadores.

## 🚀 Próximos Pasos (Hoja de Ruta)

- [ ] Aprobación final de las Especificaciones (PRD) y Arquitectura.
- [ ] Desarrollo de maquetas (Wireframes/UI) de la aplicación móvil.
- [ ] Setup del proyecto base (Frontend PWA y Backend FastAPI).
- [ ] Integración y pruebas con la API del Agente (ej. OpenAI / Gemini).
