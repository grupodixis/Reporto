# Modelos de Datos y Esquemas JSON

El núcleo de la arquitectura basada en Agentes es el "SPEC Driven Design". Obligamos a la Inteligencia Artificial a devolver un objeto JSON que cumple exactamente con el siguiente modelo de datos.

Esto se implementará típicamente utilizando `Pydantic` en el backend de Python.

## Entidades Principales

### 1. `Reporte` (Entidad Raíz)
Contiene la información global de la visita.

```json
{
  "id": "uuid",
  "fecha": "2026-05-12T10:00:00Z",
  "cliente": {
    "nombre": "Estructuras Metálicas SL",
    "ubicacion": "Nave 4, Polígono Industrial"
  },
  "descripcion_trabajo": "Resumen general generado por la IA sobre lo que hay que hacer en la obra basado en el dictado.",
  "partidas": [
    // Lista de objetos de tipo PartidaTrabajo
  ]
}
```

### 2. `PartidaTrabajo`
Representa un bloque de trabajo específico dentro del reporte (ej. "Desmontaje de cubierta", "Instalación de vigas").

```json
{
  "titulo": "Instalación de Vigas IPN",
  "descripcion_tecnica": "Colocación y soldadura de 5 vigas IPN de 3 metros...",
  "materiales": [
    {
      "tipo": "Viga IPN",
      "dimensiones": "3 metros",
      "cantidad": 5,
      "unidad": "uds"
    }
  ],
  "mano_de_obra": [
    {
      "perfil": "Soldador Oficial 1ª",
      "horas_estimadas": 4,
      "cantidad_operarios": 2
    }
  ],
  "herramientas_necesarias": [
    "Equipo de soldadura TIG",
    "Grúa elevadora pequeña"
  ],
  "observaciones_seguridad": "Trabajo en altura, requiere arnés de seguridad."
}
```

## Prompt Engineering: El "Harness" de la IA

Para garantizar que el modelo LLM devuelva exactamente los esquemas anteriores, el System Prompt debe contener instrucciones de control estrictas:

```text
Eres un Analista Técnico Metalúrgico experto en presupuestos y obras.
A continuación recibirás una transcripción de voz de un operario en campo y una serie de fotografías asociadas.

Tu objetivo es extraer la información y estructurarla ESTRICTAMENTE en el siguiente formato JSON.
No debes incluir ningún otro texto en tu respuesta, solo un bloque JSON válido.

Reglas:
1. Deduce las herramientas necesarias aunque el operario no las mencione, basándote en la naturaleza del trabajo metálico.
2. Si un material no tiene cantidad especificada pero se ve en las fotos, haz una estimación e indícalo en las observaciones.
3. Clasifica la mano de obra en perfiles profesionales (ej. Soldador, Peón, Montador).

<JSON_SCHEMA>
{...}
</JSON_SCHEMA>
```
