# Design

## Experiencia

Interfaz de una sola página, en español, centrada en leer notas y conversar con ellas. Diseño sobrio de herramienta de estudio, adaptable a móvil y escritorio.

## Distribución

- Encabezado con nombre del proyecto y estado de la sesión.
- Panel de notas con acción para cargar archivos, lista de nombres y acción para quitar cada nota.
- Área principal de conversación con bienvenida breve, mensajes y referencias a archivos.
- Campo de pregunta y botón de envío, con envío por Enter.

En pantallas estrechas, el panel de notas se coloca antes de la conversación y ambos ocupan el ancho disponible.

## Estados

- **Vacío:** explicar que se carguen notas para comenzar.
- **Cargando:** indicar lectura, procesamiento o generación y desactivar envíos duplicados.
- **Error:** mostrar una explicación breve y permitir reintentar.
- **Sin evidencia:** indicar que las notas cargadas no contienen información suficiente.
- **Respuesta:** distinguir visualmente usuario y asistente, y mostrar debajo las fuentes recuperadas.

## Accesibilidad y contenido

- Usar etiquetas asociadas a controles, foco visible y contraste legible.
- Anunciar estados de carga y error con regiones accesibles.
- No presentar una respuesta como respaldada si no hay fragmentos recuperados.
- No incluir datos de ejemplo como si fueran notas reales del usuario.
