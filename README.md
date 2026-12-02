# Markdown Notes RAG

Chat web para consultar notas Markdown propias mediante recuperación de contexto (RAG).

## Arranque local

Requiere Node.js 22 o superior. Desde DEVAPP, ejecuta `npm install` y luego `npm start`. Abre http://127.0.0.1:3000.

Para generar respuestas, copia `.env.example` a `.env` y configura `AI_ENDPOINT` con la URL completa de un endpoint compatible con Chat Completions, `AI_MODEL` con el identificador del modelo y `AI_API_KEY` con la clave. Reinicia el servidor tras editar la configuración.

Puedes cargar y quitar notas incluso antes de configurar la API. Las notas viven en memoria y se pierden al detener el servidor. Cuando hay coincidencias, la pregunta y hasta cuatro fragmentos se envían al proveedor configurado.

## Pruebas

`npm test` ejecuta las pruebas de validación de Markdown, división en fragmentos y búsqueda textual.

## Documentos

- [requirements.md](requirements.md): alcance y criterios de aceptación.
- [architecture.md](architecture.md): componentes y flujo técnico.
- [design.md](design.md): experiencia y comportamiento de la interfaz.
- [tasks.md](tasks.md): trabajo ordenado para construir y validar el producto.
- [AGENTS.md](AGENTS.md): reglas para agentes y colaboradores del repositorio.
