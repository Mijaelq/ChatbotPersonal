# Agent Instructions

## Antes de cambiar código

- Lee `requirements.md`, `architecture.md`, `design.md` y la tarea correspondiente en `tasks.md`.
- Trabaja dentro del alcance acordado. Si una decisión cambia requisitos o arquitectura, actualiza primero los documentos afectados.
- Implementa una tarea concreta por vez y marca su estado solo cuando esté terminada.

## Principios

- **SOLID:** cada módulo debe tener una responsabilidad clara y depender de interfaces simples cuando haga falta.
- **KISS:** prioriza la solución más sencilla que cubra los requisitos actuales.
- **YAGNI:** no añadas funciones, infraestructura o abstracciones sin una necesidad presente.
- **DRY:** evita duplicar reglas o lógica, sin crear abstracciones prematuras.

## Límites del proyecto

- Mantén la clave API en variables de entorno del servidor. Nunca la envíes al cliente ni la guardes en Git.
- No añadas framework frontend, base de datos, autenticación, agentes ni MCP sin actualizar y acordar primero la especificación.
- Valida entradas y devuelve errores claros. No registres claves ni contenido sensible.
- Mantén la interfaz en español y conserva el soporte de teclado y foco visible.
