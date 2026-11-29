# NexaMarket — Mini Marketplace

Desarrollé este proyecto para el Laboratorio 15 de Desarrollo de Aplicaciones Web Avanzado de TECSUP. Mi objetivo es integrar una API REST en Node.js y Express con un frontend Next.js y persistencia MySQL mediante Sequelize.

## Estado verificable

Conservé la actividad guiada en el commit `dfbc3830740879278f7e2f59effe00c966ec1e2a` antes de iniciar la ampliación. Su frontend superó ESLint, TypeScript y compilación; el backend superó 38 pruebas locales. La versión final del frontend también superó ESLint, TypeScript y compilación, y el backend ampliado superó 54 pruebas locales.

Después de resolver el bloqueo inicial de conexión, configuré MySQL real en Railway, apliqué la migración controlada e inicialicé los datos sin eliminar registros. La integración final aprobó 26 comprobaciones HTTP reales, incluyendo login de ambos roles, registro CUSTOMER, rechazo de elevación de rol, permisos, CRUD, filtro y persistencia de categoría e imagen. La versión guiada se recuperó posteriormente desde su commit aislado y aprobó 12 comprobaciones HTTP. Las capturas de esa recuperación se identifican como posteriores al desbloqueo, sin atribuirles una fecha anterior.

El backend local está operativo en `http://localhost:3001` y el frontend en `http://localhost:3000`. Desplegué el backend gratuito en Render y el frontend en Vercel. Comprobé HTTP 200 en el health del backend y en el login público. La API pública superó otras 26 comprobaciones HTTP reales contra Railway. Después de actualizar y recompilar Render, comprobé preflight permitido para Vercel y localhost (204) y rechazo de un origen ajeno (403). La prueba definitiva de interfaz pública aprobó 12 comprobaciones funcionales y 2 comprobaciones móviles adicionales, con catálogo y administración a 390 px sin desbordamiento horizontal. Los resultados y limitaciones se detallan en [ENTREGA-LAB15.md](ENTREGA-LAB15.md).

## Tecnologías

Utilicé Node.js 24.21.0, npm 11.19.0 y Git 2.50.1 en macOS. El backend usa CommonJS, Express 5, Sequelize 6, mysql2, dotenv y CORS; para la ampliación se incorporan bcryptjs, jsonwebtoken y limitación de solicitudes. El frontend usa Next.js 16.4.6, React 19.3, TypeScript, Tailwind CSS 4.3 y App Router con Turbopack.

## Arquitectura

El navegador consume el frontend Next.js. La actividad guiada consulta Express directamente; la ampliación utiliza Route Handlers de Next.js como intermediarios para mantener la sesión en una cookie HttpOnly. Express aplica autenticación y autorización antes de acceder a MySQL. La base requerida es MySQL en Railway; no utilicé un motor alternativo. Implementé los modelos `User`, `Role` y `Category`, los controladores de autenticación y los middlewares de autorización. Comprobé el acceso de ambos roles mediante solicitudes reales contra MySQL.

```text
LAB15-Web-Avanzado/
├── backend-marketplace/       # API Express, modelos Sequelize, scripts y pruebas
├── frontend-marketplace/      # Next.js, componentes, tipos y recursos locales
├── database/                  # SQL de datos iniciales
├── evidencias/                # Registros reales separados por fase
├── README.md
├── prompts.md
├── INDICE-EVIDENCIAS.md
└── ENTREGA-LAB15.md
```

## Instalación y configuración

Desde la raíz del proyecto:

```bash
npm ci --prefix backend-marketplace
npm ci --prefix frontend-marketplace
cp backend-marketplace/.env.example backend-marketplace/.env
cp frontend-marketplace/.env.example frontend-marketplace/.env.local
```

Completo `backend-marketplace/.env` con los parámetros públicos de conexión de mi instancia MySQL en Railway. Estos ejemplos indican nombres de variables; no contienen credenciales reales:

```dotenv
DB_HOST=HOST_PUBLICO_MYSQL
DB_PORT=3306
DB_NAME=railway
DB_USER=USUARIO_MYSQL
DB_PASSWORD=REEMPLAZAR_LOCALMENTE
PORT=3001
JWT_SECRET=GENERAR_UN_SECRETO_ALEATORIO_PRIVADO
FRONTEND_URL=http://localhost:3000
```

En `frontend-marketplace/.env.local` configuro:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:3001/api
APP_URL=http://localhost:3000
```

`NEXT_PUBLIC_API_URL` es una dirección pública de la API y nunca debe incluir contraseñas. El secreto JWT permanece exclusivamente en el backend. Los archivos `.env`, las credenciales de evaluación y el archivo académico privado están excluidos de Git. Configuro `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_CUSTOMER_EMAIL` y `SEED_CUSTOMER_PASSWORD` solamente en el `.env` privado si deseo crear cuentas de evaluación. El archivo local de credenciales contiene los valores privados de las cuentas creadas por el seed. Verifiqué el acceso de CUSTOMER y ADMIN mediante las pruebas HTTP de integración. La cuenta ADMIN debe eliminarse o cambiar su contraseña después de la revisión académica. Consulto los `.env.example` de cada aplicación para las variables adicionales del despliegue.

## Ejecución local

Con la conexión Railway configurada, inicializo los datos sin borrar tablas y ejecuto ambos procesos en terminales separadas:

```bash
cd backend-marketplace
npm run migrate
npm run seed
npm run dev
```

```bash
cd frontend-marketplace
npm run dev
```

El frontend usa `http://localhost:3000`; el backend usa `http://localhost:3001`. `/health` comprueba la conexión MySQL. `npm run migrate` aplica la ampliación controlada y `npm run seed` inicializa productos, categorías, roles y, cuando existen variables privadas, los usuarios de evaluación. Ambas operaciones fallaron inicialmente con `SequelizeAccessDeniedError`; después de configurar la conexión pública real de Railway, las ejecuté correctamente y preservé los registros existentes. No uso `force: true`.

## API REST

Las respuestas mantienen `{ success, message, data }` y mensajes en español.

| Método | Ruta | Permiso de la versión final |
|---|---|---|
| GET | `/` | Público, estado de API |
| GET | `/health` | Público, disponibilidad de MySQL |
| POST | `/api/auth/register` | Público, asignación exclusiva CUSTOMER |
| POST | `/api/auth/login` | Público |
| GET | `/api/auth/me` | Sesión válida |
| GET | `/api/categories` | CUSTOMER y ADMIN |
| GET | `/api/products` | CUSTOMER y ADMIN; filtro `categoryId` |
| GET | `/api/products/:id` | CUSTOMER y ADMIN |
| POST | `/api/products` | ADMIN |
| PUT | `/api/products/:id` | ADMIN |
| DELETE | `/api/products/:id` | ADMIN |

Durante la actividad guiada, los cinco endpoints de productos permanecieron sin autenticación. En la ampliación, el backend debe exigir un JWT válido y comprobar el rol almacenado para las modificaciones. La interfaz por sí sola no concede permisos.

## Modelos y validaciones

`Product` mantiene `id`, `nombre`, `precio DECIMAL(10,2)`, `descripcion` y timestamps sobre la tabla `products`. La ampliación agrega `CategoryId` e `ImageUrl`. `Category` tiene nombre único y relación de uno a muchos con productos. `User` contiene nombre, correo único, hash de contraseña y `RoleId`; `Role` distingue CUSTOMER y ADMIN.

Valido nombres no vacíos de hasta 100 caracteres, precios positivos finitos compatibles con dos decimales e IDs enteros positivos. La ampliación contempla correo, contraseña, tokens vencidos y autorización real en el backend. El registro público no debe crear administradores.

| Rol | Catálogo `/` | Detalle `/products/[id]` | Administración `/admin` | Modificar API |
|---|---|---|---|---|
| Sin sesión | Redirección a login | Redirección a login | Redirección a login | 401 |
| CUSTOMER | Permitido | Permitido | Bloqueado | 403 |
| ADMIN | Permitido | Permitido | Permitido | Permitido |

## Funcionalidades

Implementé la estructura del CRUD, el catálogo con precios en soles, detalle dinámico y panel administrativo con estados de carga, mensajes de error y confirmación de eliminación. La ampliación incluye la arquitectura de autenticación, roles, categorías, imágenes locales, filtro y panel con métricas calculadas a partir de la API. Las pruebas HTTP de integración comprobaron las operaciones del backend contra Railway. La prueba E2E aprobó 15 verificaciones de interfaz y sesión: render de login/registro, viewport móvil, login CUSTOMER y ADMIN, catálogo, filtro Audio, imagen de detalle, bloqueo CUSTOMER, modificación directa rechazada con 403, cierre de sesión, creación, edición con recarga, eliminación temporal y cookie HttpOnly/SameSite Lax.

## Pruebas y evidencias

En la fase guiada ejecuté 38 pruebas locales aprobadas, sin simular éxitos de MySQL. Cubren CORS, preflight, validaciones, IDs, errores JSON, límite de cuerpo y contratos HTTP. También se aprobaron `npm run lint`, `npx tsc --noEmit` y `npm run build` del frontend guiado. La ampliación del backend superó 54 pruebas locales: se verificaron autenticación obligatoria, tokens inválidos y vencidos, firma, emisor y audiencia JWT, roles, validación de registro y comparación segura con bcrypt. Estas pruebas locales se complementaron con 26 comprobaciones HTTP reales contra MySQL, que sí acreditan login y persistencia, y 15 verificaciones E2E de interfaz. El reporte está en `evidencias/04-Tarea-Final/pruebas-backend-final.txt`.

```bash
npm test --prefix backend-marketplace
cd frontend-marketplace
npm run lint
npx tsc --noEmit
npm run build
```

La auditoría de dependencias del backend reportó cuatro vulnerabilidades moderadas transitivas relacionadas con `sequelize`/`uuid` y `nodemon`/`minimatch`, sin corrección automática disponible; la auditoría del frontend guiado reportó cero vulnerabilidades. No apliqué cambios incompatibles para ocultar estos resultados.

El CRUD persistente y los inicios de sesión reales del backend se comprobaron contra MySQL de Railway. Los servicios públicos ya responden; la comprobación integral de producción se detalla en el reporte de evidencias. El [índice de evidencias](INDICE-EVIDENCIAS.md) enlaza las 29 capturas obligatorias y 3 adicionales realmente existentes. No se han fabricado capturas de Railway ni URLs de producción.

## Despliegue en Render

Creo un Web Service desde este repositorio, rama `main`, con Root Directory `backend-marketplace`, Build Command `npm ci`, Start Command `npm start` y Health Check Path `/health`. Configuro una versión de Node compatible y las variables privadas `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET` y `FRONTEND_URL`, además de las variables de seed que requiera el script. Respeto `PORT` asignado por Render. No contrato un plan de pago.

Desplegué el servicio gratuito y comprobé HTTP 200 con conexión MySQL operativa en [health del backend](https://lab15-nexamarket-api.onrender.com/health). La API pública está en [Render](https://lab15-nexamarket-api.onrender.com). Las 26 comprobaciones de autenticación, permisos, CRUD y persistencia de la API pública fueron aprobadas y están registradas en el reporte de producción.

## Despliegue en Vercel y CORS

Importo el mismo repositorio, rama `main`, Framework Preset Next.js y Root Directory `frontend-marketplace`. Configuro `NEXT_PUBLIC_API_URL` con la URL real de Render terminada en `/api`. `APP_URL` es opcional: si no existe, la validación de origen utiliza `request.nextUrl.origin`. En el despliegue actual no se configuró `APP_URL`. No utilizo localhost en producción. Debo volver a desplegar cuando cambien variables usadas en la compilación.

Actualizo `FRONTEND_URL` del backend con los orígenes exactos autorizados, separados por comas cuando corresponda: localhost para desarrollo y el dominio real de Vercel. No utilizo comodines. Compruebo preflight y rechazo de orígenes ajenos. La cookie de sesión debe ser HttpOnly, SameSite y Secure en producción; Next.js intermedia las solicitudes autenticadas para los dominios separados.

El [login público de NexaMarket](https://lab15-nexamarket.vercel.app/login) respondió HTTP 200. La aplicación está publicada en [Vercel](https://lab15-nexamarket.vercel.app). Configuré el dominio exacto de Vercel en `FRONTEND_URL` del backend junto con localhost. Después de la recompilación, verifiqué preflight 204 para ambos orígenes y 403 para un dominio no autorizado. La integración completa de interfaz pública fue aprobada: login de CUSTOMER y ADMIN, catálogo MySQL real, filtro, detalle, restricciones, CRUD persistente, cookie Secure/HttpOnly/SameSite Lax y vistas móviles. El reporte definitivo es [REPORTE-PRODUCCION-FINAL.txt](evidencias/05-Despliegue-Produccion/REPORTE-PRODUCCION-FINAL.txt).

## Repositorio

- [Repositorio completo](https://github.com/naomisanchez-coder/LAB15Web-MiniMarketplace)
- [Backend](https://github.com/naomisanchez-coder/LAB15Web-MiniMarketplace/tree/main/backend-marketplace)
- [Frontend](https://github.com/naomisanchez-coder/LAB15Web-MiniMarketplace/tree/main/frontend-marketplace)

Los directorios iniciales se publicaron en `main`. El resultado final de publicación y sincronización debe comprobarse después del último commit.

## Adaptaciones respecto a la guía

Utilicé Node 24 compatible con la versión instalada de Next.js, en lugar del ejemplo Node 18 de la guía. Mantuve CommonJS y los nombres de archivos, métodos y atributos solicitados. Adapté los parámetros dinámicos a la API de Next.js instalada y reforcé validaciones, CORS y manejo de errores. Como no se proporcionó el SQL adjunto mencionado por la guía, creé `database/01-productos-iniciales.sql` y un seed idempotente equivalentes. Conservé los registros con sincronización sin borrado destructivo; la ampliación requiere una migración controlada. La guía repite el enlace de repositorio backend: interpreto el segundo como enlace del frontend dentro de este monorepositorio.

## Verificación final de producción

La versión corregida superó 12 comprobaciones funcionales de navegador en Vercel y 2 verificaciones móviles adicionales. Verifiqué los accesos CUSTOMER/ADMIN, catálogo de MySQL real, filtro Audio, imagen de detalle, restricción CUSTOMER al panel y a modificaciones directas, creación, edición persistida tras recargar, eliminación del registro temporal y cookie Secure/HttpOnly/SameSite Lax. El catálogo y el panel no presentaron desbordamiento horizontal a 390 px.

Los primeros intentos públicos registraron timeouts y una navegación que reutilizaba redirecciones prefetched después del login. Corregí la renovación de navegación al iniciar y cerrar sesión, redeployé y repetí la prueba. Conservé los registros diagnósticos y distinguí el reporte final aprobado; los errores iniciales quedaron resueltos.
