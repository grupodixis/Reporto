# Arquitectura del Sistema: Reporto

El sistema está diseñado siguiendo una arquitectura moderna de **Agentes de IA guiados (SPEC Driven / Harness Engineering)**. La separación clara entre Frontend, Backend y el motor de IA garantiza escalabilidad y facilidad de mantenimiento.

## 1. Diagrama de Alto Nivel

```mermaid
graph TD
    subgraph Frontend [Aplicación Cliente - PWA]
        A[Interfaz de Usuario PWA] --> B(Captura de Fotos y Voz)
        B --> C{Gestor de Estado Local}
    end

    subgraph Backend [Servidor - FastAPI]
        D[API Gateway REST/GraphQL]
        E[Orquestador de Agentes]
        F[Generador de PDF]
    end

    subgraph AI [Motor de Inteligencia Artificial]
        G[LLM Model - ej. GPT-4o / Gemini Pro]
    end
    
    subgraph Datos [Persistencia e Integración]
        H[(Base de Datos Principal)]
        I[Almacenamiento S3 - Fotos]
        J[Integración Externa - ERP/Notion]
    end

    C -- "Envía Raw Data (JSON+Imágenes)" --> D
    D --> E
    E -- "Envía Prompt Estricto (Harness)" --> G
    G -- "Devuelve JSON Estructurado" --> E
    E --> H
    E --> D
    D -- "Devuelve Datos Procesados" --> A
    A -- "Solicita Informe Final" --> F
    F --> D
    F -- "Sincroniza" --> J
```

## 2. Componentes Principales

### 2.1. Frontend (Aplicación Móvil - PWA)
- **Tecnología Sugerida:** React.js / Vite / TypeScript + TailwindCSS.
- **Responsabilidad:** Toma ágil de datos de campo.
- **Características Clave:**
  - Acceso a hardware (Cámara y Micrófono).
  - Almacenamiento local (IndexedDB o LocalStorage) para modo offline-first.

### 2.2. Backend (API y Orquestación)
- **Tecnología Sugerida:** Python (FastAPI).
- **Responsabilidad:** Autenticación, validación de datos, enrutamiento y orquestación del Agente de IA.
- **Flujo de Orquestación (Harness Engineering):**
  1. Recibe la petición del frontend con el transcrito de la voz y las imágenes.
  2. Construye un prompt complejo combinando las directrices del negocio (System Prompts estáticos) con la información del usuario.
  3. Inyecta los esquemas JSON (`Pydantic`) esperados como salida para obligar al LLM a responder en un formato predecible (SPEC Driven).
  4. Valida el JSON de respuesta. Si la IA alucina o el formato falla, el orquestador repite la petición o aplica correcciones.

### 2.3. Agente de Inteligencia Artificial
- **Tecnología Sugerida:** Modelos multimodales avanzados (Gemini Pro Vision o GPT-4o).
- **Rol:** Actúa como un *Analista Técnico de Presupuestos*. Toma datos desordenados y deduce los materiales exactos, las herramientas necesarias y estima los tiempos de acuerdo al contexto dado.

### 2.4. Generación de Informes e Integración
- **PDF:** Uso de librerías como `WeasyPrint` o `ReportLab` en el backend para generar documentos visualmente atractivos.
- **Integraciones:** Webhooks o APIs (ej. Notion API) para sincronizar el estado de la visita y los presupuestos con el sistema central de la empresa.
