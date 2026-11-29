# Punto de control y recuperación de la actividad guiada

Conservé la versión guiada sin autenticación en el commit `dfbc383`. En ese punto, el frontend tenía compilación, ESLint y TypeScript aprobados, y el backend había aprobado 38 pruebas locales. La conexión Railway todavía no estaba configurada y no pude comprobar entonces la persistencia ni capturar un catálogo conectado.

Después de recibir la configuración privada real de Railway, reproduje ese commit en `.guided-replay/`, carpeta excluida de Git, conservando la implementación final. Para ejecutar ambas versiones simultáneamente utilicé `http://localhost:3002` para el backend guiado y `http://localhost:3003` para su frontend; adapté únicamente la raíz de Turbopack para reutilizar las dependencias instaladas.

El 28 de noviembre de 2026 a las 23:32, hora de Lima, ejecuté el CRUD real desde la interfaz guiada, comprobé creación, edición y eliminación de un producto temporal y guardé las capturas 09–12 en esta carpeta. No se eliminaron productos principales. Las 12 solicitudes HTTP de la fase guiada también aprobaron contra MySQL real; sus respuestas se conservan en `../02-Pruebas-Backend/resultados-fase1.json`.

Estas son capturas tardías de la versión inicial preservada; no fueron tomadas antes de comenzar la ampliación. Su recuperación responde a la excepción por bloqueo de infraestructura indicada en la solicitud. El archivo `reproduccion-guiada.json` registra la fecha UTC real, el commit, los puertos empleados y el resultado del CRUD de interfaz, sin errores JavaScript.
