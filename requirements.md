# Requirements

## Objetivo

Construir una aplicación web personal que permita cargar notas `.md` y responder preguntas usando únicamente el contenido recuperado de esas notas. El proyecto sirve como portafolio para una pasantía de desarrollo de software enfocado en IA.

## Alcance inicial

- El usuario carga uno o más archivos Markdown desde su dispositivo.
- La aplicación extrae texto, lo divide en fragmentos y permite consultarlo.
- Para cada pregunta, recupera los fragmentos más relevantes y los envía como contexto a un proveedor de IA.
- La respuesta muestra referencias a los nombres de archivo utilizados.
- Si el contexto no basta, la aplicación comunica que no encontró información suficiente.
- La clave del proveedor se configura solo en el servidor mediante variable de entorno.

## Fuera de alcance

Autenticación, colaboración, despliegue público, procesamiento de otros formatos, agentes autónomos y servidor MCP. Embeddings y almacenamiento vectorial quedan como mejora posterior, después de una primera búsqueda textual funcional.

## Requisitos funcionales

- **RF1:** aceptar archivos `.md` y rechazar extensiones no admitidas con un mensaje claro.
- **RF2:** mostrar las notas cargadas y permitir quitar una nota.
- **RF3:** recibir preguntas en español y recuperar fragmentos de las notas cargadas.
- **RF4:** generar respuestas con el contexto recuperado e indicar sus fuentes.
- **RF5:** manejar preguntas sin coincidencias y errores del proveedor sin perder el estado de la interfaz.

## Requisitos no funcionales

- **RNF1:** no exponer claves API en el navegador ni en el control de versiones.
- **RNF2:** mantener una interfaz usable en escritorio y móvil, con estados de carga, vacío y error.
- **RNF3:** limitar tamaño y cantidad de archivos en el servidor mediante configuración explícita.
- **RNF4:** organizar el código por responsabilidades y evitar complejidad prematura.

## Criterios de aceptación

- Se puede cargar una nota, hacer una pregunta respondible y obtener una respuesta con el nombre de la fuente.
- Una pregunta no respondida por las notas devuelve el mensaje de información insuficiente.
- Extensiones inválidas y fallos de API producen mensajes entendibles.
- La clave API solo existe en configuración local ignorada por Git y en el entorno del servidor.
