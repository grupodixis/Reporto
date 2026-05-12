# Product Requirements Document (PRD): Reporto

## 1. Introducción y Visión
**Reporto** es una aplicación diseñada para el sector metalúrgico que permite a los técnicos comerciales de campo documentar visitas, levantamientos técnicos y mediciones in situ de forma rápida y profesional.

El objetivo es eliminar el uso de papel, notas desordenadas y transcripciones manuales, utilizando una interfaz conversacional (dictado de voz) y toma de fotografías que un Agente de Inteligencia Artificial se encarga de interpretar, estructurar y volcar en un formato profesional de informe (PDF o integración ERP).

## 2. Perfiles de Usuario (User Personas)
1. **Técnico Comercial / Instalador (Campo):** Utiliza la aplicación móvil (PWA) para tomar fotos, dictar observaciones de obra, medidas y materiales necesarios de forma rápida. No quiere perder tiempo tecleando.
2. **Administrador / Jefe de Obra (Oficina):** Revisa los informes estructurados generados por la IA, aprueba presupuestos o planifica los trabajos en función de las mediciones y reportes recibidos.

## 3. Casos de Uso (Use Cases)

### CU01: Toma de Datos en Visita
- El técnico llega al lugar (ej. nave industrial del cliente).
- Abre Reporto, crea un nuevo "Reporte de Visita".
- Toma varias fotografías de las estructuras metálicas o espacios a medir.
- Acompaña las fotos con notas de voz: *"Se necesitan 5 vigas IPN de 3 metros, hay que desmontar la cubierta actual que son unos 50 metros cuadrados y tardaremos unas 2 horas de mano de obra con dos operarios"*.
- El sistema guarda los audios transcritos y las fotos localmente.

### CU02: Procesamiento Inteligente (AI Agent)
- El técnico pulsa "Generar Informe".
- La aplicación envía los textos transcritos y las imágenes al backend.
- El Agente de IA procesa la información en base a unas *instrucciones de sistema (Harness)* estrictas y extrae:
  - **Materiales** (tipo, cantidad, dimensiones).
  - **Mano de Obra** (perfiles, horas estimadas).
  - **Trabajos a realizar** (descripción estructurada).
- El sistema devuelve un JSON estructurado que la interfaz muestra al técnico para su revisión.

### CU03: Revisión y Generación de PDF
- El técnico revisa la propuesta estructurada en la pantalla de su móvil. Si es necesario, edita algún campo.
- Pulsa "Finalizar".
- El sistema genera un informe en PDF con formato profesional (con el logo de la empresa, las fotos adjuntas y los datos estructurados en tablas).
- (Opcional) El sistema sincroniza automáticamente estos datos con el ERP de la empresa o una base de datos en Notion.

## 4. Requisitos Funcionales y No Funcionales

### Funcionales
- La app debe funcionar como una **PWA (Progressive Web App)** para poder instalarse en el móvil sin pasar por las tiendas de aplicaciones.
- Capacidad de usar la cámara y el micrófono del dispositivo.
- Dictado de voz a texto nativo o apoyado en APIs (ej. Whisper).
- Motor de IA para extracción de entidades (Materiales, Tiempos, Tareas).
- Generación de documentos PDF con el informe final.

### No Funcionales
- **Rapidez:** La subida de fotos y procesamiento debe ser lo suficientemente ágil para hacerse en tiempo real o en "modo ráfaga" durante la visita.
- **Offline-First (Deseable):** Capacidad de tomar fotos y notas de voz sin conexión a internet, encolando el envío al Agente de IA para cuando haya cobertura.
- **Trazabilidad:** Guardar la raw data (audio transcrito original) junto con la interpretación de la IA, para futuras auditorías o correcciones.
