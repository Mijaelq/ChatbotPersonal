# Architecture

## Decisiones iniciales

- Cliente: HTML, CSS y JavaScript sin framework.
- Servidor: Node.js con Express.
- Persistencia inicial: memoria del proceso. Las notas se vuelven a cargar al reiniciar.
- Recuperación inicial: búsqueda textual sencilla por fragmentos. Diseñar el punto de recuperación para poder añadir embeddings más adelante, sin construir esa capa ahora.
- Proveedor IA: API externa encapsulada detrás de un módulo de servidor.

## Estructura propuesta

```text
DEVAPP/
  docs/
  public/
    index.html
    styles.css
    app.js
  src/
    server.js
    routes/
      notes.js
      chat.js
    services/
      markdown.js
      retrieval.js
      aiProvider.js
  .env.example
  .gitignore
  package.json
```

Los documentos de especificación permanecen en la raíz durante esta etapa. `docs/` queda disponible para documentación futura del producto.

## Flujo de consulta

1. El navegador envía la pregunta al endpoint de chat.
2. El servidor obtiene los fragmentos relevantes de las notas cargadas.
3. Si no hay contexto relevante, responde con información insuficiente sin llamar al proveedor.
4. Si hay contexto, el servicio del proveedor genera una respuesta limitada a ese contexto.
5. El servidor devuelve respuesta y referencias de archivo al navegador.

## Límites y responsabilidades

- Las rutas validan la solicitud y conectan servicios, sin lógica de recuperación.
- `markdown.js` valida y normaliza notas.
- `retrieval.js` divide y busca fragmentos.
- `aiProvider.js` contiene la integración externa y lee la clave desde el entorno.
- El cliente solo presenta notas, preguntas, respuestas y estados de la aplicación.

La persistencia en memoria simplifica el prototipo. Si luego se necesita que las notas sobrevivan reinicios, se evaluará almacenamiento local antes de añadir una base de datos.
