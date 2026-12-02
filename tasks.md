# Tasks

## Fase 0 — Especificación

- [x] Acordar objetivo, alcance inicial y exclusiones.
- [x] Definir arquitectura y experiencia de interfaz.
- [x] Ordenar implementación y criterios de aceptación.

## Fase 1 — Esqueleto

- [x] Crear `package.json`, servidor Express y estructura de carpetas.
- [x] Añadir `.gitignore` y `.env.example`; documentar arranque local.
- [x] Construir la página estática con estados vacío, carga y error.

## Fase 2 — Notas y recuperación

- [x] Implementar carga y validación de archivos `.md`, con límites configurables.
- [x] Mantener notas en memoria y permitir listarlas y quitarlas.
- [x] Extraer texto, dividirlo en fragmentos con referencia al archivo y buscar por relevancia textual.
- [x] Añadir pruebas para validación, división y recuperación.

## Fase 3 — Consulta con IA

- [x] Implementar el adaptador del proveedor mediante configuración de entorno.
- [x] Crear endpoint de chat con recuperación, contexto, fuentes y caso sin evidencia.
- [x] Conectar la interfaz y manejar errores, carga y referencias.
- [ ] Verificar criterios de aceptación manualmente y registrar cómo ejecutar la aplicación.

## Fase posterior

- [ ] Evaluar embeddings y almacenamiento vectorial con un conjunto pequeño de preguntas.
- [ ] Evaluar MCP como herramienta de consulta si aporta valor al caso de uso.
