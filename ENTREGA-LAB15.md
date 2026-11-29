# Entrega del Laboratorio 15

## Estado real de cumplimiento

Este archivo registra lo implementado y lo comprobado; una funcionalidad escrita no equivale a una prueba integral aprobada. El bloqueo inicial de configuración privada de MySQL en Railway fue resuelto. No se ha sustituido el motor requerido. Los despliegues públicos ya responden; la integración completa y CORS se verifican por separado en el reporte de producción.

| Requisito | Estado | Evidencia o condición |
|---|---|---|
| Parte 1: MySQL en Railway | Verificada | Conexión pública real, migración y seed exitosos |
| Parte 2: backend Express y Sequelize | Implementado | CRUD, validaciones y estructura docente |
| Pruebas locales backend guiado | Aprobadas | 38/38; registro en evidencias |
| CRUD con persistencia MySQL | Verificado mediante HTTP | Integración final: 26 comprobaciones aprobadas |
| Parte 3: frontend Next.js | Implementado y compilado en ambas fases | ESLint, TypeScript y build aprobados |
| Capturas del punto 3.9 | Obtenidas desde versión guiada recuperada | PNG 09–12 existentes; reproducción posterior documentada |
| Conservación de versión guiada | Cumplida | Commit `dfbc3830740879278f7e2f59effe00c966ec1e2a` |
| Autenticación, usuarios y roles | Backend verificado con MySQL | Login ADMIN/CUSTOMER, registro y permisos comprobados por HTTP |
| Categorías, imágenes y filtro | Implementados; API verificada | Persistencia de CategoryId/ImageUrl y filtro comprobados por HTTP |
| Cookie HttpOnly y protección de rutas | Verificadas en E2E | Login por rol, restricción CUSTOMER, logout y cookie comprobados |
| Pruebas locales backend final | Aprobadas | 54/54; tokens, roles, bcrypt y validaciones sin conexión MySQL |
| CORS local | Aprobado en pruebas locales | Origen permitido, rechazo y preflight |
| CORS Vercel | Verificado después del despliegue | Vercel y localhost 204; origen ajeno 403 |
| Backend en Render | Desplegado y health verificado | HTTP 200 y MySQL operativo en URL pública |
| Frontend en Vercel | Desplegado y verificado | 12 comprobaciones funcionales públicas y 2 móviles aprobadas |
| Integración API pública | Verificada | 26 comprobaciones HTTP contra Render/Railway y prueba de interfaz pública aprobadas |
| Credenciales de evaluación | Cuentas creadas y login HTTP verificado | Archivo privado excluido de Git; no se publican valores |
| Documentación técnica | Preparada | README, prompts e índice de evidencias |

## Pruebas realizadas

- Backend guiado: 38 pruebas locales aprobadas, 0 fallidas. Se comprobaron respuestas HTTP, validaciones, CORS, preflight, JSON inválido y límite de tamaño sin simular persistencia.
- Frontend guiado: ESLint, TypeScript y compilación aprobados. Las rutas respondieron, mostrando indisponibilidad real de la API cuando no había backend operativo.
- Arranque del backend: falló con `SequelizeAccessDeniedError` al no contar con los parámetros privados de Railway. No se declara como una prueba de conexión exitosa.
- Backend final: 54 pruebas locales aprobadas, 0 fallidas. Se verificaron rechazo de tokens inválidos o vencidos, roles, validaciones de autenticación y bcrypt sin simular usuarios persistidos.
- Migración y seed: fallaron inicialmente con `SequelizeAccessDeniedError`. Tras configurar Railway real, ambos se ejecutaron correctamente. Se crearon productos, categorías, roles y cuentas de evaluación; secretos y credenciales permanecen privados.
- Integración backend final: 26 comprobaciones HTTP aprobadas contra MySQL real, incluyendo autenticación de ambos roles, registro y correo duplicado, rechazo de elevación de rol, restricciones CUSTOMER, CRUD, persistencia de CategoryId/ImageUrl y filtro.
- Recuperación guiada: 12 comprobaciones HTTP aprobadas sobre la versión recuperada desde el commit guiado, con API en puerto 3002 y frontend en 3003. Estas verificaciones se realizaron después de resolver el bloqueo inicial.
- Frontend final: ESLint, TypeScript y compilación aprobados. La ejecución E2E definitiva aprobó 15 comprobaciones: login/registro visibles, diseño móvil, acceso de ambos roles, catálogo real, filtro, imagen, restricción CUSTOMER, rechazo 403, logout, CRUD persistente y cookie HttpOnly/SameSite Lax.
- Auditoría npm: backend con cuatro vulnerabilidades moderadas sin corrección automática disponible; frontend guiado con cero vulnerabilidades.
- Evidencias guiadas: capturas 09–12 obtenidas posteriormente a partir del commit original aislado, después de resolver Railway. Se usaron puertos 3002/3003 para conservar los servicios finales en 3001/3000.
- API pública: 26 comprobaciones HTTP adicionales aprobadas contra Render y Railway, incluyendo login, permisos y CRUD persistente.
- CORS de producción: aprobado después de la recompilación de Render; preflight Vercel y localhost respondieron 204 y el origen ajeno respondió 403.
- Interfaz de producción: 12 comprobaciones funcionales definitivas aprobadas y 2 comprobaciones móviles adicionales de catálogo/administración a 390 px, sin desbordamiento horizontal. Se verificaron ambos roles, catálogo, filtro, detalle, restricciones, CRUD persistente y cookie Secure/HttpOnly/SameSite Lax.
- Los timeouts y redirecciones de los primeros intentos fueron diagnosticados, corregidos y verificados tras desplegar nuevamente. El reporte definitivo es `evidencias/05-Despliegue-Produccion/REPORTE-PRODUCCION-FINAL.txt`; conservo los registros históricos sin confundirlos con el resultado final.
- Requisitos funcionales y 29 capturas obligatorias completados. Se agregaron tres capturas adicionales de despliegue corregido y vistas móviles.

Los resultados finales deben leerse junto a los registros existentes en `evidencias/`; el informe no sustituye pruebas no ejecutadas.

## Repositorio y versión guiada

- [Repositorio completo](https://github.com/naomisanchez-coder/LAB15Web-MiniMarketplace)
- [Backend](https://github.com/naomisanchez-coder/LAB15Web-MiniMarketplace/tree/main/backend-marketplace)
- [Frontend](https://github.com/naomisanchez-coder/LAB15Web-MiniMarketplace/tree/main/frontend-marketplace)

La guía repite dos apartados de repositorio backend. Interpreto el segundo como el enlace al frontend; ambas aplicaciones se entregan dentro de un único repositorio.

Conservé la versión guiada en `dfbc3830740879278f7e2f59effe00c966ec1e2a`. Los cambios posteriores se publicaron progresivamente en `origin/main`, sin commits vacíos ni force push. Para comprobar el estado definitivo del repositorio después del último commit utilizo:

```bash
git log --oneline
git status --short --branch
git rev-list --count HEAD
git rev-parse HEAD
git rev-list --left-right --count HEAD...origin/main
```


## Ubicación de las evidencias

Carpeta local: `/Users/naomisanchez/Desktop/LAB15-Web-Avanzado/evidencias/`.

El [índice de evidencias](INDICE-EVIDENCIAS.md) enumera las 29 capturas solicitadas y tres adicionales, con enlaces a los 32 PNG realmente existentes. Las capturas iniciales y finales deben conservarse en carpetas distintas.

## Configuración realizada y reproducible

1. Creé un proyecto exclusivo con MySQL en Railway y utilicé su conexión pública en el `.env` privado del backend. Comprobé conexión y persistencia reales sin publicar sus credenciales.
2. Apliqué la migración controlada y el seed idempotente. Verifiqué usuarios, categorías y productos, usando registros temporales para CRUD y conservando el catálogo principal.
3. Recuperé el commit guiado en una copia aislada y obtuve las capturas 09–12 después de resolver el bloqueo inicial. Utilicé los puertos 3002/3003 para no reemplazar la versión final; la reproducción conserva el código original.
4. Desplegué el servicio gratuito de Render desde `main`, raíz `backend-marketplace`, build `npm ci`, start `npm start` y health `/health`. Configuré las variables privadas DB, JWT y orígenes, sin contratar un servicio de pago.
5. Publiqué en Vercel desde `main`, raíz `frontend-marketplace`, preset Next.js, con `NEXT_PUBLIC_API_URL` apuntando a la API real de Render. No configuré `APP_URL`: la validación de origen usa el origen de la solicitud como alternativa.
6. Actualicé `FRONTEND_URL` en Render con Vercel y localhost, esperé la recompilación y comprobé CORS mediante preflight permitido y rechazo de un origen ajeno.

Backend público: [Render](https://lab15-nexamarket-api.onrender.com), con [health HTTP 200](https://lab15-nexamarket-api.onrender.com/health). Frontend público: [NexaMarket en Vercel](https://lab15-nexamarket.vercel.app), con [login HTTP 200](https://lab15-nexamarket.vercel.app/login). La comprobación integral de producción se registra en `evidencias/05-Despliegue-Produccion/`.
