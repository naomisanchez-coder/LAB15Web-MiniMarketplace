# Registro de prompts y participación de IA

Utilicé asistencia de IA para analizar la guía, extraer texto y código de sus imágenes, implementar el backend y frontend, preparar pruebas y organizar la documentación. Los resultados de conexión, persistencia y despliegue se reportan únicamente cuando existe verificación real.

## Instrucciones adicionales aplicadas

La instrucción posterior de la estudiante autorizó Google Chrome exclusivamente para Railway, Render, Vercel, GitHub y pruebas del LAB15. Se priorizó automatización sin controlar físicamente mouse ni teclado, sin interferir con Safari, otras pestañas o proyectos, y sin contratar servicios de pago. Las credenciales debían configurarse directamente en archivos privados y no compartirse en el chat. Posteriormente, la estudiante amplió la autorización para utilizar Computer Use completo en Chrome y las aplicaciones necesarias para continuar este laboratorio. Esta actualización no autoriza modificar otros proyectos ni contratar servicios de pago.

La estudiante también autorizó explícitamente crear o habilitar la red pública necesaria para el servicio MySQL exclusivo del laboratorio. Se mantuvo la prohibición de contratar planes de pago y de publicar secretos.

## Correcciones y decisiones registradas

- Conservé una versión guiada antes de iniciar autenticación, usando la excepción de infraestructura indicada en el prompt porque Railway no estaba configurado.
- Separé implementaciones de resultados comprobados; no presenté errores de conexión como catálogo persistido.
- Adapté Next.js a las APIs de la versión instalada y mantuve los nombres y responsabilidades de la guía.
- Sustituí el SQL adjunto ausente por un script equivalente documentado.
- Interpreté la segunda referencia duplicada al repositorio backend como referencia al frontend.
- Resolví el bloqueo de Railway mediante la conexión pública autorizada, apliqué migración y seed, y ejecuté pruebas reales locales y de producción.
- En el frontend publicado detecté que una sesión válida podía seguir una redirección prefetched almacenada por la navegación SPA. Se cambió login/logout a navegación completa con `window.location.assign` y destinos constantes, y posteriormente se recompiló, desplegó y verificó la corrección con las pruebas públicas definitivas aprobadas.
- Documenté `APP_URL` como variable opcional; el despliegue actual usa el origen de la solicitud como alternativa y no declara esa variable como configurada.

## Prompt principal

Se conserva el texto principal solicitado, con las rutas personales sustituidas por `/RUTA_LOCAL`. Los valores de entorno son nombres o ejemplos, no credenciales reales. Este registro contiene las instrucciones de redacción académica originales; no contiene las cinco respuestas académicas redactadas.

# DESARROLLO COMPLETO DEL LABORATORIO 15 — WEB AVANZADO

Actúa como desarrollador Fullstack Senior y ejecuta de manera autónoma el desarrollo completo de mi Laboratorio 15 del curso Desarrollo de Aplicaciones Web Avanzado de TECSUP, denominado Conexión Backend-Frontend: Mini Marketplace.

Soy estudiante del quinto ciclo de la carrera de Diseño y Desarrollo de Software.

**IMPORTANTE: dispongo de menos de 30 minutos para culminar y entregar este trabajo.** Optimiza los tiempos, ejecuta las tareas independientes en paralelo cuando sea posible y prioriza el cumplimiento de todos los requisitos obligatorios.

No te limites a explicarme cómo realizar las actividades. Necesito que ejecutes realmente la implementación, las pruebas, las capturas, los commits, los pushes y los despliegues que estén a tu alcance.

# 1. FUENTE PRINCIPAL Y CUMPLIMIENTO DE LA GUÍA

Adjunto el documento original de mi docente:

`GLAB-S15-EAREVALO-2026-1.docx`

Este documento contiene 17 páginas y será la fuente principal y obligatoria para toda la implementación.

Antes de comenzar:

- Lee y analiza las 17 páginas del documento.
- Extrae y analiza las imágenes incrustadas en el Word, especialmente aquellas que contienen fragmentos de código.
- Si es necesario, extrae las imágenes originales desde la estructura interna del archivo DOCX.
- No te limites al contenido textual del documento.
- Utiliza los códigos proporcionados por mi docente como base real de la implementación.
- Respeta los nombres de archivos, atributos, modelos, métodos, rutas, dependencias y estructura de la guía.
- No sustituyas las tecnologías solicitadas por otras alternativas.
- Realiza únicamente las adaptaciones necesarias para la compatibilidad con macOS, las versiones actuales de las dependencias, la seguridad y la tarea final.
- Documenta brevemente las adaptaciones realizadas.
- Si algún fragmento no es legible, indícalo y reconstruye su funcionalidad siguiendo el contexto de la guía.

El desarrollo debe dividirse obligatoriamente en dos fases:

**FASE 1: ACTIVIDAD GUIADA**

- Parte 1: Configuración de MySQL en Railway.
- Parte 2: Implementación del backend Node.js.
- Parte 3: Implementación del frontend Next.js.
- Pruebas y capturas de la aplicación inicial.

**FASE 2: TAREA FINAL**

- Autenticación y seguridad.
- Usuarios y roles.
- Categorías e imágenes.
- Filtro por categorías.
- Despliegue en Render y Vercel.
- Configuración de CORS.
- Pruebas y evidencias finales.

NO comiences la ampliación de la tarea final sin haber completado, probado y guardado las capturas correspondientes a la actividad guiada.

# 2. CONFIGURACIÓN DEL ENTORNO DE TRABAJO

Trabajaremos en macOS utilizando Visual Studio Code.

Crea la carpeta:

`/RUTA_LOCAL/LAB15-Web-Avanzado`

Realiza las siguientes actividades:

- Abre exclusivamente esta carpeta en VS Code.
- Comprueba las versiones instaladas de Node.js, npm y Git.
- Utiliza una versión de Node.js compatible con Next.js y las dependencias del backend.
- Inicializa Git en la raíz del proyecto.
- Configura la rama principal main.
- Vincula el repositorio público:

`https://github.com/naomisanchez-coder/LAB15Web-MiniMarketplace.git`

- Comprueba que el remoto sea correcto.
- Crea un archivo .gitignore antes de incorporar variables sensibles.
- Realiza un primer commit de inicialización y su correspondiente push antes de desarrollar las funcionalidades.

No modifiques otros proyectos, repositorios, carpetas ni ventanas de trabajo ajenas a este laboratorio.

Todos los cambios deben realizarse exclusivamente dentro de la carpeta indicada.

# 3. ESTRUCTURA GENERAL DEL PROYECTO

Organiza el proyecto de la siguiente manera:

```text
LAB15-Web-Avanzado/
├── backend-marketplace/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   ├── app.js
│   │   └── server.js
│   ├── scripts/
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── frontend-marketplace/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── types/
│   │   └── lib/
│   ├── public/
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── database/
├── evidencias/
│   ├── 01-Configuracion-Railway/
│   ├── 02-Pruebas-Backend/
│   ├── 03-Actividad-Guiada/
│   ├── 04-Tarea-Final/
│   └── 05-Despliegue-Produccion/
├── README.md
├── prompts.md
├── INDICE-EVIDENCIAS.md
├── ENTREGA-LAB15.md
├── CONCLUSIONES-LAB15.txt
├── CREDENCIALES-PRUEBA.txt
└── .gitignore
```

Adapta los archivos técnicos adicionales según las necesidades reales del proyecto.

No inicialices repositorios Git independientes dentro de backend-marketplace ni frontend-marketplace.

Utilizaremos un único repositorio público con ambas aplicaciones independientes.

Los archivos CONCLUSIONES-LAB15.txt y CREDENCIALES-PRUEBA.txt serán exclusivamente locales y deberán estar excluidos de Git.

# 4. FASE 1 — PARTE 1: CONFIGURACIÓN DE MYSQL EN RAILWAY

Sigue los pasos 1.1, 1.2 y 1.3 de las páginas 2 y 3 del laboratorio.

- Utiliza Railway como proveedor de base de datos.
- Crea o utiliza un proyecto exclusivo para este laboratorio.
- Configura una instancia MySQL.
- Obtén los parámetros de conexión necesarios.
- Utiliza la conexión pública para acceder desde el backend local y desde Render.
- Comprueba la conectividad real.

Si necesitas que inicie sesión en Railway o cree manualmente el servicio, comunícamelo inmediatamente con instrucciones breves y exactas.

Mientras realizo esos pasos, continúa desarrollando las partes que no dependan de la conexión.

No sustituyas Railway por Neon, SQLite, PostgreSQL ni otro motor de base de datos.

Configura el archivo privado backend-marketplace/.env utilizando las variables de la guía:

```env
DB_HOST=
DB_PORT=
DB_NAME=
DB_USER=
DB_PASSWORD=
PORT=3001
```

Posteriormente incorpora las variables necesarias para la tarea final:

```env
JWT_SECRET=
FRONTEND_URL=http://localhost:3000
```

Agrega las demás variables necesarias según la arquitectura implementada.

Crea un archivo .env.example con valores de ejemplo seguros.

Nunca publiques contraseñas, cadenas de conexión, tokens, claves JWT ni credenciales reales.

No contrates servicios de pago ni introduzcas datos bancarios sin mi autorización.

Guarda las capturas reales correspondientes a esta configuración.

# 5. FASE 1 — PARTE 2: IMPLEMENTACIÓN DEL BACKEND

Sigue los pasos y códigos de las páginas 4 a 9 del laboratorio.

## 5.1 Creación del proyecto

Crea la carpeta backend-marketplace y utiliza JavaScript con CommonJS, tal como indica la guía.

Configura package.json tomando como base las dependencias proporcionadas por mi docente:

- cors: ^2.8.5
- dotenv: ^17.2.3
- express: ^5.1.0
- mysql2: ^3.15.3
- sequelize: ^6.37.7

Instala nodemon como dependencia de desarrollo.

Utiliza versiones compatibles y registra cualquier ajuste necesario respecto a las versiones originales.

Configura inicialmente:

```json
{
  "main": "src/server.js",
  "type": "commonjs",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}
```

Agrega posteriormente los scripts de pruebas e inicialización de datos.

Ejecuta npm install.

## 5.2 Configuración de Sequelize

Crea el archivo:

`src/config/database.js`

Respeta el código del paso 2.6 de la guía.

Utiliza:

- Sequelize.
- Dialecto mysql.
- Variables de entorno.
- Host y puerto configurables.
- logging: false.
- Pool de conexiones.
- Manejo de errores.

Toma como referencia la configuración original del pool:

- max: 5
- min: 0
- acquire: 30000
- idle: 10000

## 5.3 Modelo Product

Crea:

`src/models/Product.js`

Utiliza el modelo original de la guía, con los siguientes atributos:

- id: INTEGER, primaryKey y autoIncrement.
- nombre: STRING(100), allowNull false y validación notEmpty.
- precio: DECIMAL(10,2), allowNull false.
- descripcion: TEXT, allowNull true.

Mantén:

- tableName: products.
- timestamps: true.

El precio deberá ser mayor que cero, respetando las validaciones del controlador de la guía.

No agregues todavía CategoryId ni ImageUrl en esta primera fase.

## 5.4 Controlador de productos

Crea:

`src/controllers/product.controller.js`

Analiza y utiliza como base los fragmentos de código de las páginas 6 y 7.

Implementa los métodos originales:

- getAllProducts.
- getProductById.
- createProduct.
- updateProduct.
- deleteProduct.

Utiliza las operaciones correspondientes de Sequelize:

- Product.findAll().
- Product.findByPk().
- Product.create().
- product.update().
- product.destroy().

Mantén la estructura JSON de respuesta original:

```json
{
  "success": true,
  "message": "Mensaje de la operación",
  "data": {}
}
```

Utiliza mensajes claros en español y los códigos HTTP correspondientes:

- 200: operación correcta.
- 201: registro creado.
- 400: solicitud inválida.
- 404: producto no encontrado.
- 500: error interno.

Complementa las validaciones de la guía:

- Nombre obligatorio.
- Nombre no compuesto únicamente por espacios.
- Longitud máxima de 100 caracteres.
- Precio obligatorio.
- Precio numérico, finito y mayor que cero.
- Precio compatible con DECIMAL(10,2).
- IDs válidos.
- Descripción opcional.

No ocultes errores ni devuelvas resultados simulados.

## 5.5 Módulo de rutas

Crea:

`src/routes/products.js`

Respeta las rutas originales del paso 2.9:

- router.get('/', getAllProducts).
- router.get('/:id', getProductById).
- router.post('/', createProduct).
- router.put('/:id', updateProduct).
- router.delete('/:id', deleteProduct).

Los endpoints finales serán:

- GET /api/products
- GET /api/products/:id
- POST /api/products
- PUT /api/products/:id
- DELETE /api/products/:id

En esta actividad inicial todavía no deben requerir autenticación, tal como se desarrolla en la guía.

La protección se incorporará en la tarea final.

## 5.6 Configuración global de Express

Crea:

`src/app.js`

Utiliza como base el código del paso 2.10:

- Importar Express.
- Importar CORS.
- Importar las rutas de productos.
- Configurar los middlewares.
- Configurar express.json().
- Mapear /api/products.
- Implementar una ruta raíz que indique que la API está funcionando.
- Implementar respuesta 404 para rutas inexistentes.
- Exportar app.

Agrega una ruta /health para verificar el servicio.

Durante el desarrollo local permite el origen del frontend localhost:3000.

## 5.7 Arranque del servidor

Crea:

`src/server.js`

Utiliza como base el código del paso 2.11.

Implementa:

- Importación de app.
- Importación de Sequelize.
- Configuración de dotenv.
- Puerto process.env.PORT o 3001.
- sequelize.authenticate().
- Sincronización de modelos.
- app.listen().
- Manejo de errores de arranque.

La guía utiliza sequelize.sync({ alter: true }). Puedes utilizar una estrategia compatible para una base exclusiva del laboratorio durante el desarrollo, pero evita modificaciones destructivas y utiliza una migración controlada para incorporar los campos de la tarea final.

Nunca utilices force: true ni elimines tablas automáticamente.

Ejecuta:

```bash
npm run dev
```

Comprueba que el backend funcione en:

`http://localhost:3001`

## 5.8 Datos iniciales

La guía indica ejecutar un script SQL adjunto para insertar datos de prueba.

Busca primero si este archivo existe entre los materiales proporcionados.

Si no está disponible, crea un script SQL equivalente y documenta esta sustitución.

Guárdalo en la carpeta database/.

Genera también un script seed idempotente.

Incorpora entre 8 y 12 productos tecnológicos, por ejemplo:

- Laptop Lenovo IdeaPad.
- Smartphone Samsung Galaxy.
- Smartwatch Xiaomi Mi Band 9.
- Audífonos inalámbricos JBL.
- Teclado mecánico.
- Mouse inalámbrico Logitech.
- Monitor LG.
- Tablet Samsung Galaxy Tab.
- Parlante Bluetooth.
- Accesorios tecnológicos.

Utiliza nombres, descripciones y precios coherentes.

Expresa los precios en soles peruanos.

No dupliques registros al ejecutar nuevamente la inicialización.

## 5.9 Pruebas de endpoints

Ejecuta las pruebas indicadas en las páginas 8 y 9.

GET de todos los productos:

```bash
curl --location 'http://localhost:3001/api/products'
```

GET de un producto:

```bash
curl --location 'http://localhost:3001/api/products/5'
```

Adapta el ID a un registro realmente existente si fuera necesario.

POST de un producto:

```bash
curl --location 'http://localhost:3001/api/products' \
  --header 'Content-Type: application/json' \
  --data '{
    "nombre": "Smartwatch Xiaomi Mi Band 9",
    "precio": 199.90,
    "descripcion": "Pulsera inteligente con monitoreo de salud"
  }'
```

Utiliza el ID real devuelto por la creación para probar PUT y DELETE.

PUT:

```bash
curl --location --request PUT \
  'http://localhost:3001/api/products/ID_REAL' \
  --header 'Content-Type: application/json' \
  --data '{
    "nombre": "Smartwatch Xiaomi Mi Band 8 Pro",
    "precio": 229.90,
    "descripcion": "Nueva versión con pantalla más grande"
  }'
```

DELETE:

```bash
curl --location --request DELETE \
  'http://localhost:3001/api/products/ID_REAL'
```

Verifica adicionalmente:

- Precio negativo.
- Precio igual a cero.
- Nombre vacío.
- Producto inexistente.
- Solicitudes inválidas.
- Persistencia de los cambios.

No elimines los productos principales utilizados en el catálogo.

Guarda las evidencias reales de cada operación antes de incorporar la autenticación.

Realiza commits y pushes progresivos.

# 6. FASE 1 — PARTE 3: IMPLEMENTACIÓN DEL FRONTEND NEXT.JS

Sigue los códigos y pasos de las páginas 9 a 15.

Crea el proyecto utilizando:

```bash
npx create-next-app@latest frontend-marketplace
```

Configura:

- TypeScript.
- ESLint.
- Tailwind CSS.
- App Router.
- Turbopack.
- Directorio src/.
- Alias @/.

Utiliza una versión estable compatible con el entorno.

Configura el archivo privado .env.local:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Crea un archivo .env.example.

## 6.1 Tipos de datos

Crea:

`src/types/product.ts`

Utiliza como base el código del punto 3.1 de la guía.

Implementa las interfaces:

Product:

- id.
- nombre.
- precio.
- descripcion.
- createdAt.
- updatedAt.

ApiResponse<T>:

- success.
- message.
- data.

Adapta correctamente el tipo precio, teniendo en cuenta que Sequelize puede devolver los DECIMAL como cadenas.

## 6.2 Navbar

Crea:

`src/components/Navbar.tsx`

Respeta la funcionalidad del punto 3.2.

Incluye:

- Nombre de la aplicación.
- Enlace a la página principal.
- Enlace a Productos.
- Enlace a Admin.
- Navegación mediante Link de Next.js.

En la actividad guiada, el acceso al panel administrativo todavía será directo.

## 6.3 Footer

Crea:

`src/components/Footer.tsx`

Sigue el punto 3.3 de la guía.

Incluye el nombre del marketplace, año actual y derechos reservados.

## 6.4 Layout

Modifica:

`src/app/layout.tsx`

Sigue el punto 3.4.

Integra:

- Navbar.
- Footer.
- Metadata.
- Idioma español.
- Estilos globales.
- Contenido principal.

## 6.5 Página principal

Modifica:

`src/app/page.tsx`

Utiliza como base el código de la página 11.

Implementa:

- Función getProducts.
- Consumo real de la API mediante fetch.
- NEXT_PUBLIC_API_URL.
- cache: 'no-store'.
- Manejo de respuestas.
- Estado vacío.
- Catálogo de productos mediante tarjetas.
- Nombre.
- Precio.
- Descripción.
- Enlace al detalle del producto.

No utilices datos estáticos para simular la conexión.

## 6.6 Página de detalle

Crea:

`src/app/products/[id]/page.tsx`

Utiliza el código del punto 3.6 de la página 12.

Implementa:

- Función getProduct.
- Consulta por ID.
- Rutas dinámicas.
- fetch con cache: 'no-store'.
- notFound() cuando el producto realmente no exista.
- Manejo diferenciado de errores de conexión.
- Nombre del producto.
- Precio.
- Descripción.
- ID.
- Enlace para regresar al catálogo.

Adapta el manejo de params según la versión instalada de Next.js.

## 6.7 Página de administración

Crea:

`src/app/admin/page.tsx`

Utiliza los fragmentos de código de las páginas 13, 14 y 15.

Mantén el enfoque original:

- 'use client'.
- useState.
- useEffect.
- fetchProducts.
- handleSubmit.
- handleEdit.
- handleDelete.
- handleCancel.
- loading.
- formData.
- editingId.

Implementa:

- Listado de productos.
- Formulario para crear.
- Formulario para editar.
- Nombre.
- Precio.
- Descripción.
- Botones Crear, Actualizar y Cancelar.
- Eliminación con confirmación.
- Actualización del listado.
- Estados de carga.
- Mensajes de éxito y error.

Todas las operaciones deben ejecutarse sobre el backend real y persistir en MySQL.

## 6.8 Ejecución y comprobación

Ejecuta el frontend:

```bash
npm run dev
```

Comprueba:

- http://localhost:3000
- http://localhost:3000/admin
- http://localhost:3000/products/ID_REAL

Prueba desde la interfaz el CRUD completo.

# 7. PUNTO DE CONTROL OBLIGATORIO — CAPTURAS ANTES DE LA TAREA

Este punto es especialmente importante.

La página 15, apartado 3.9 de mi guía, exige colocar capturas de:

- http://localhost:3000
- http://localhost:3000/admin

Antes de incorporar usuarios, roles, autenticación, categorías e imágenes:

1. Comprueba que el backend y frontend iniciales funcionan correctamente.
2. Realiza las pruebas CRUD.
3. Guarda las capturas reales de la página principal.
4. Guarda las capturas reales del panel administrativo.
5. Guarda una captura adicional del detalle de producto.
6. Guarda las evidencias del backend.
7. Realiza los commits y pushes correspondientes.
8. Registra el hash del commit que contiene la versión completa de la actividad guiada.

Las capturas deben realizarse utilizando Playwright, las herramientas de navegador o las herramientas de captura disponibles.

No avances a la tarea final hasta haber completado este punto, salvo que exista un bloqueo real de infraestructura o de captura. En ese caso, registra exactamente lo pendiente y conserva un commit de la versión guiada para obtener esas evidencias después sin perderla.

No reemplaces posteriormente estas capturas con las de la tarea final.

Necesito conservar ambas versiones para colocarlas en diferentes apartados de mi documento académico.

# 8. FASE 2 — TAREA FINAL: AUTENTICACIÓN Y SEGURIDAD

Implementa todos los requerimientos de la página 16 del laboratorio.

## 8.1 Modelos de usuarios y roles

Crea tablas independientes:

- Users.
- Roles.

Establece la relación entre ambos modelos.

Roles obligatorios:

- CUSTOMER.
- ADMIN.

Los usuarios deberán contener como mínimo:

- ID.
- Nombre.
- Correo electrónico único.
- Contraseña cifrada mediante hash seguro.
- RoleId.
- Timestamps.

Utiliza bcryptjs para el hash de contraseñas y JWT para la autenticación.

No almacenes contraseñas en texto plano dentro de la base de datos.

## 8.2 Endpoints de autenticación

Implementa:

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

Implementa los controladores, rutas y middlewares correspondientes.

Valida:

- Nombre obligatorio.
- Formato del correo electrónico.
- Correo único.
- Contraseña con longitud adecuada.
- Credenciales correctas.
- Tokens válidos y no vencidos.
- Existencia del usuario.

El registro público debe asignar exclusivamente el rol CUSTOMER.

No permitas que un usuario se registre como ADMIN manipulando el cuerpo de la solicitud.

## 8.3 Autorización del backend

Crea middlewares para:

- Autenticación.
- Validación del token.
- Autorización según rol.

Protege los endpoints de productos:

- GET /api/products: CUSTOMER y ADMIN.
- GET /api/products/:id: CUSTOMER y ADMIN.
- POST /api/products: exclusivamente ADMIN.
- PUT /api/products/:id: exclusivamente ADMIN.
- DELETE /api/products/:id: exclusivamente ADMIN.

Utiliza:

- HTTP 401 para usuarios sin autenticación válida.
- HTTP 403 para usuarios autenticados sin permisos.

No dependas únicamente de ocultar botones del frontend.

El backend debe validar realmente los permisos.

## 8.4 Login y registro en Next.js

Crea:

- /login
- /register

Implementa:

- Formularios modernos.
- Validación de campos.
- Mensajes de éxito y error.
- Mostrar y ocultar contraseña.
- Estados de carga.
- Navegación entre login y registro.
- Cierre de sesión.
- Persistencia segura de sesión.
- Redirecciones según corresponda.

Utiliza cookies HttpOnly y una arquitectura compatible con los dominios separados de Vercel y Render.

Puedes utilizar Route Handlers de Next.js como intermediarios para las solicitudes autenticadas.

No almacenes tokens sensibles en localStorage.

Configura adecuadamente SameSite, Secure en producción y protección frente a solicitudes de origen indebido.

## 8.5 Middleware de rutas

Implementa middleware.ts o proxy.ts, según la versión instalada de Next.js.

Respeta exactamente la matriz de la página 16:

CUSTOMER:

- /
- /products/[id]

ADMIN:

- /
- /products/[id]
- /admin

Las páginas /login y /register deben estar disponibles para usuarios sin sesión.

Comportamiento obligatorio:

- Un usuario sin sesión no puede acceder a páginas protegidas.
- Un CUSTOMER puede consultar el catálogo y los detalles.
- Un CUSTOMER no puede acceder a /admin.
- Un ADMIN puede consultar el catálogo, detalles y panel administrativo.
- Un CUSTOMER no puede ejecutar operaciones de modificación mediante solicitudes directas.
- El Navbar debe mostrar opciones según el rol autenticado.
- La sesión debe validarse realmente, no solamente comprobar la existencia de una cookie.

## 8.6 Credenciales de evaluación

Crea dos usuarios de prueba exclusivos para la evaluación:

- Usuario CUSTOMER.
- Usuario ADMIN.

Utiliza un script seed seguro e idempotente.

Genera credenciales de prueba mediante variables privadas.

Verifica que ambas cuentas permitan iniciar sesión y tengan los permisos correspondientes.

Guarda las credenciales reales en:

`/RUTA_LOCAL/LAB15-Web-Avanzado/CREDENCIALES-PRUEBA.txt`

Este archivo deberá estar excluido de Git.

No publiques las credenciales en el README, repositorio, prompts.md, capturas ni documentación pública.

Necesito estas credenciales para colocarlas exclusivamente en mi documento Word de entrega al docente.

Advierte que la cuenta ADMIN de evaluación permite modificar el catálogo público y debe eliminarse o cambiar su contraseña después de la revisión académica.

# 9. FASE 2 — TAREA FINAL: AMPLIACIÓN DE DATOS

## 9.1 Modelo Categories

Crea la tabla Categories utilizando Sequelize.

Incluye:

- ID.
- Nombre único.
- Timestamps.

Establece la relación de una categoría con muchos productos.

Agrega exactamente los campos solicitados por la guía al modelo Product:

- CategoryId.
- ImageUrl.

Utiliza una migración o ampliación controlada que preserve los registros existentes.

No elimines los productos de la primera actividad.

## 9.2 Datos de categorías

Crea categorías iniciales:

- Laptops y computación.
- Smartphones y tablets.
- Audio.
- Accesorios.
- Wearables.

Asigna correctamente las categorías a los productos.

Implementa:

- GET /api/categories.
- Consulta de productos por categoría mediante un parámetro de filtro, si resulta conveniente.

## 9.3 Imágenes de productos

Agrega imágenes coherentes con cada producto.

Prioriza recursos locales, optimizados y con uso permitido o ilustraciones propias.

No utilices enlaces rotos.

Comprueba que las imágenes se visualicen correctamente tanto en desarrollo como en producción.

Utiliza Next Image cuando sea apropiado.

No agregues archivos excesivamente pesados.

## 9.4 Filtro por categorías

Actualiza el frontend para incluir:

- Selector de categorías.
- Opción Todos.
- Filtrado funcional.
- Cantidad de resultados.
- Estado vacío.
- Nombre de categoría en cada tarjeta.
- Imagen de producto.

Los datos deben provenir del backend real.

## 9.5 Actualización del panel ADMIN

Amplía el formulario de administración con:

- Nombre.
- Precio.
- Descripción.
- Categoría.
- URL o ruta válida de imagen.

Incluye vista previa de la imagen cuando sea posible.

Comprueba que los nuevos campos se guarden y recuperen correctamente desde MySQL.

Mantén las operaciones CRUD originales.

# 10. DISEÑO VISUAL PROFESIONAL

Utiliza como nombre comercial de la aplicación:

**NexaMarket**

Quiero una interfaz visualmente moderna, atractiva y profesional.

La aplicación debe estar en español y mostrar los precios en soles peruanos.

Diseño recomendado:

- Paleta de colores violeta, índigo, azul oscuro y acentos turquesa.
- Fondos claros.
- Tipografía moderna.
- Encabezados con jerarquía visual.
- Tarjetas de productos bien organizadas.
- Imágenes de tamaño uniforme.
- Bordes redondeados.
- Sombras suaves.
- Iconos coherentes.
- Etiquetas de categorías.
- Botones atractivos.
- Estados hover y focus.
- Mensajes de éxito y error.
- Indicadores de carga.
- Estados vacíos.
- Diseño responsive.

En la actividad guiada puedes aplicar un diseño limpio sin alterar la lógica original.

En la tarea final mejora el diseño y adapta la navegación a los nuevos roles.

## 10.1 Catálogo CUSTOMER

Incluye:

- Encabezado atractivo.
- Bienvenida al usuario.
- Sección de productos.
- Filtro por categorías.
- Tarjetas con imágenes.
- Precios formateados.
- Acceso al detalle.
- Navegación según el rol.

## 10.2 Panel ADMIN

Incluye:

- Encabezado administrativo.
- Indicadores calculados a partir de datos reales.
- Total de productos.
- Total de categorías.
- Precio promedio.
- Formulario organizado.
- Listado o tabla responsive.
- Botones de edición y eliminación.
- Confirmaciones.
- Retroalimentación visual de las operaciones.

## 10.3 Login y registro

Utiliza formularios modernos, claros y coherentes con la identidad visual del marketplace.

No agregues funcionalidades innecesarias que retrasen la entrega.

El carrito, las compras y los pagos no están desarrollados como requerimientos específicos del procedimiento ni de la tarea final. Prioriza las funcionalidades explícitamente exigidas por mi docente.

No sacrifiques el cumplimiento funcional por detalles decorativos.

# 11. VALIDACIONES Y PRUEBAS INTEGRALES

Ejecuta pruebas reales de todos los requisitos.

## 11.1 Backend

Comprueba:

- Conexión real a Railway.
- Existencia de las tablas.
- Listado de productos.
- Consulta por ID.
- Creación.
- Edición.
- Eliminación.
- Validación de nombres.
- Validación de precios.
- Registros inexistentes.
- Registro de usuarios.
- Correos duplicados.
- Inicio de sesión.
- Contraseñas incorrectas.
- Tokens inválidos.
- Tokens vencidos.
- Roles correctamente asignados.
- Intento de registro como ADMIN rechazado o neutralizado.
- Restricción de operaciones ADMIN para CUSTOMER.
- Categorías.
- Persistencia de CategoryId.
- Persistencia de ImageUrl.

## 11.2 Frontend

Comprueba:

- Página de inicio.
- Página de detalle.
- Login.
- Registro.
- Cierre de sesión.
- Acceso CUSTOMER.
- Acceso ADMIN.
- Bloqueo de /admin para CUSTOMER.
- Bloqueo de páginas protegidas sin sesión.
- Filtro por categorías.
- Creación de productos.
- Edición.
- Eliminación.
- Imágenes.
- Estados vacíos.
- Mensajes de error.
- Persistencia de datos al recargar.
- Diseño responsive.

Utiliza Playwright o las herramientas de navegador disponibles para realizar pruebas de interfaz reales.

Comprueba tamaños de escritorio y móvil.

## 11.3 Validaciones técnicas

Ejecuta en el frontend:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Ejecuta las pruebas automatizadas del backend.

Si algún comando falla, identifica y corrige su causa.

No desactives TypeScript, ESLint ni las validaciones para ocultar errores.

No fabriques resultados de pruebas.

Utiliza registros temporales para las pruebas de modificación y conserva los datos principales de la aplicación.

Guarda un reporte de resultados indicando pruebas ejecutadas, aprobadas, fallidas y pendientes.

# 12. DESPLIEGUE DEL BACKEND EN RENDER

La página 16 exige desplegar el backend en Render.

Prepara la configuración:

- Repositorio: LAB15Web-MiniMarketplace.
- Rama: main.
- Root Directory: backend-marketplace.
- Build Command: npm ci.
- Start Command: npm start.
- Health Check Path: /health.

Utiliza una versión de Node.js compatible.

Configura las variables de entorno necesarias:

```env
DB_HOST=
DB_PORT=
DB_NAME=
DB_USER=
DB_PASSWORD=
JWT_SECRET=
FRONTEND_URL=
```

Incorpora las demás variables requeridas por la implementación.

Respeta el puerto proporcionado por Render.

No publiques las variables privadas en GitHub.

Si tienes acceso autorizado a las herramientas necesarias y existe una sesión activa, realiza el despliegue.

Si necesitas mi intervención manual:

- Comunícamelo inmediatamente.
- Indícame exactamente qué opción seleccionar.
- Indícame los nombres de las variables que debo registrar.
- Continúa ejecutando las tareas independientes.

No inventes una URL de Render.

Comprueba mediante solicitudes HTTP reales que el backend desplegado funcione.

No contrates planes de pago sin mi autorización.

# 13. DESPLIEGUE DEL FRONTEND EN VERCEL

La guía exige desplegar el frontend en Vercel.

Configura:

- Repositorio: LAB15Web-MiniMarketplace.
- Rama: main.
- Framework Preset: Next.js.
- Root Directory: frontend-marketplace.

Configura la variable:

```env
NEXT_PUBLIC_API_URL=https://DOMINIO-REAL-RENDER/api
```

Configura también las variables privadas necesarias para la arquitectura de autenticación.

No utilices localhost como dirección de la API de producción.

Si puedes ejecutar el despliegue mediante herramientas autorizadas, realízalo.

Si se requiere mi intervención, indícame exactamente los pasos necesarios.

No inventes URLs ni afirmes que el despliegue funciona sin comprobarlo.

Verifica desde la URL pública:

- Login CUSTOMER.
- Login ADMIN.
- Catálogo.
- Detalle de producto.
- Filtro por categorías.
- Panel administrativo.
- CRUD.
- Restricción de permisos.
- Conexión real con el backend.

# 14. CONFIGURACIÓN DE CORS

Cumple el cuarto requerimiento de la tarea final.

Configura el backend para permitir únicamente los orígenes autorizados.

Incluye:

- http://localhost:3000 durante el desarrollo.
- El dominio real del frontend desplegado en Vercel.

Utiliza variables de entorno.

No permitas indiscriminadamente todos los orígenes mediante comodines.

No combines un origen comodín con solicitudes que utilicen credenciales.

Comprueba:

- Solicitudes desde localhost.
- Solicitudes desde Vercel.
- Preflight OPTIONS.
- Rechazo de orígenes no autorizados.
- Autenticación.
- Operaciones CRUD.

Actualiza las variables de Render con el dominio definitivo de Vercel.

Verifica nuevamente la integración después de la configuración.

# 15. COMMITS Y PUSHES PROGRESIVOS

Quiero mantener la misma metodología de mis laboratorios anteriores.

Realiza commits progresivos, descriptivos y en español.

Todos los pushes deberán efectuarse exclusivamente a origin/main.

No esperes a terminar todo el laboratorio para realizar un único commit.

Utiliza la siguiente secuencia como referencia:

1. chore: inicializar estructura del laboratorio 15 y configuración Git
2. feat: configurar conexión MySQL mediante Sequelize y variables de entorno
3. feat: implementar modelo Product y controlador CRUD de productos
4. feat: configurar rutas REST y arranque del servidor Express
5. test: incorporar datos iniciales y verificar endpoints de productos
6. feat: inicializar frontend Next.js y componentes compartidos
7. feat: implementar catálogo y detalle de productos conectado a la API
8. feat: desarrollar panel administrativo con operaciones CRUD
9. docs: registrar evidencias y pruebas de la actividad guiada
10. feat: incorporar modelos de usuarios roles y autenticación JWT
11. feat: implementar autorización de endpoints según roles
12. feat: desarrollar login registro y protección de rutas Next.js
13. feat: incorporar categorías e imágenes al modelo de productos
14. feat: implementar filtro de categorías y ampliar panel administrativo
15. style: mejorar diseño responsive e identidad visual de NexaMarket
16. test: verificar autenticación seguridad y funcionamiento integral
17. chore: configurar despliegues de Render Vercel y CORS
18. docs: actualizar README prompts y evidencias finales

Esta secuencia es orientativa. Adapta la cantidad de commits al progreso real.

No generes commits vacíos ni fabriques un historial.

Antes de cada commit:

- Revisa git status.
- Comprueba los archivos modificados.
- Ejecuta las verificaciones correspondientes.
- Asegúrate de que no existan secretos.
- Realiza el commit.
- Ejecuta el push a origin/main.
- Comprueba el resultado.

No utilices force push.

No modifiques otros repositorios.

# 16. CAPTURAS Y EVIDENCIAS OBLIGATORIAS

Necesito que tú mismo generes las capturas reales de cada actividad, siempre que las herramientas disponibles lo permitan.

Yo misma colocaré las imágenes en mi documento Word.

No debes crear ni modificar documentos Word.

Todas las capturas deberán guardarse en formato PNG dentro de:

`/RUTA_LOCAL/LAB15-Web-Avanzado/evidencias/`

Utiliza Playwright, herramientas de navegador o capturas reales de pantalla.

No fabriques imágenes ni resultados.

No muestres contraseñas, tokens, cadenas de conexión ni secretos.

Organiza las capturas exactamente en las siguientes carpetas:

## 16.1 Carpeta 01-Configuracion-Railway

- 01-mysql-railway.png
- 02-tabla-productos-inicial.png

Estas capturas deben demostrar la configuración real de MySQL y la existencia de la tabla inicial.

## 16.2 Carpeta 02-Pruebas-Backend

- 03-conexion-backend.png
- 04-get-productos.png
- 05-get-producto-id.png
- 06-post-producto.png
- 07-put-producto.png
- 08-delete-producto.png

Las capturas deben mostrar las pruebas HTTP reales ejecutadas y sus respectivas respuestas.

Cuando sea posible, muestra también los códigos de estado.

Si no tienes acceso a una terminal gráfica, conserva los registros reales de las pruebas y señala cuáles capturas requieren intervención manual.

## 16.3 Carpeta 03-Actividad-Guiada

Estas evidencias deben guardarse ANTES de implementar la tarea final.

- 09-pagina-principal-inicial.png
- 10-detalle-producto-inicial.png
- 11-panel-administrativo-inicial.png
- 12-prueba-crud-inicial.png

Las evidencias 09 y 11 son las solicitadas expresamente por el punto 3.9 de la página 15.

No las reemplaces ni sobrescribas con capturas de la aplicación final.

## 16.4 Carpeta 04-Tarea-Final

- 13-inicio-sesion.png
- 14-registro-usuario.png
- 15-catalogo-customer.png
- 16-filtro-categorias.png
- 17-detalle-producto-imagen.png
- 18-restriccion-acceso-customer.png
- 19-panel-admin.png
- 20-creacion-producto.png
- 21-edicion-producto.png
- 22-eliminacion-producto.png
- 23-tablas-mysql-finales.png
- 24-diseno-responsive.png

Captura los resultados reales de las operaciones.

En la evidencia de restricción CUSTOMER, demuestra que el acceso al panel administrativo está bloqueado mediante una redirección o mensaje verificable.

## 16.5 Carpeta 05-Despliegue-Produccion

- 25-backend-render.png
- 26-frontend-vercel.png
- 27-catalogo-produccion.png
- 28-panel-admin-produccion.png
- 29-integracion-produccion.png

Las capturas deben mostrar las URLs reales y el funcionamiento comprobado.

Puedes generar evidencias adicionales si son necesarias.

Si alguna captura requiere mi intervención manual, comunícamelo indicando:

- Nombre del archivo pendiente.
- Pantalla exacta que debo abrir.
- URL correspondiente.
- Acción que debo realizar.
- Carpeta donde debo guardar la captura.

No detengas innecesariamente todo el desarrollo por una captura adicional que pueda obtenerse posteriormente, pero conserva la versión inicial mediante su commit.

# 17. ÍNDICE DE EVIDENCIAS

Crea un archivo:

`INDICE-EVIDENCIAS.md`

Para cada captura incluye:

- Número de evidencia.
- Nombre del archivo.
- Ruta relativa.
- Actividad correspondiente.
- Descripción breve en primera persona.
- Funcionalidad demostrada.
- Resultado real.

Redacta las descripciones con lenguaje académico natural, listas para copiar en mi documento Word.

Ejemplo:

"En esta evidencia muestro la ejecución del backend desarrollado con Node.js y Express, verificando que la conexión con la base de datos MySQL se estableció correctamente mediante Sequelize."

Organiza las evidencias en el mismo orden del laboratorio.

Diferencia claramente:

- Actividad guiada: página 15.
- Tarea final: página 16.
- Despliegues y verificaciones adicionales.

Verifica que todos los archivos referenciados realmente existan.

# 18. README FINAL DE GITHUB

Crea un README.md profesional, técnico, redactado en primera persona, como estudiante que desarrolló este laboratorio.

Incluye:

- Nombre del proyecto.
- Descripción.
- Objetivo.
- Tecnologías utilizadas.
- Arquitectura.
- Estructura de carpetas.
- Instalación.
- Configuración de variables de entorno con ejemplos seguros.
- Ejecución local.
- Endpoints del backend.
- Modelos de datos.
- Matriz de roles y permisos.
- Funcionalidades implementadas.
- Pruebas realizadas.
- Evidencias seleccionadas.
- Despliegue en Render.
- Despliegue en Vercel.
- Enlaces reales cuando estén disponibles.

IMPORTANTE:

**NO INCLUIR CONCLUSIONES ACADÉMICAS EN EL README.**

Tampoco incluir contraseñas, credenciales, tokens ni información privada.

El README debe estar centrado exclusivamente en la documentación técnica del proyecto.

# 19. ARCHIVO PROMPTS.MD

Crea un archivo:

`prompts.md`

Incluye:

- El prompt principal utilizado para desarrollar el laboratorio.
- Las instrucciones adicionales que realmente se utilicen.
- Breve registro de las correcciones solicitadas.
- Participación de la IA durante el desarrollo.

Elimina de este archivo cualquier secreto, contraseña o información privada antes de publicarlo.

Publica prompts.md en el repositorio GitHub.

# 20. ARCHIVO DE ENTREGA

Crea:

`ENTREGA-LAB15.md`

Incluye un checklist de cumplimiento de los requisitos de la guía.

Registra:

- Estado de la Parte 1.
- Estado de la Parte 2.
- Estado de la Parte 3.
- Evidencias de la actividad guiada.
- Autenticación y seguridad.
- Usuarios y roles.
- Categorías e imágenes.
- Filtro por categorías.
- Despliegue backend.
- Despliegue frontend.
- CORS.
- Resultados de pruebas.
- Enlaces de GitHub.
- Enlaces reales de producción.
- Ubicación de las evidencias.

La guía repite dos veces el apartado de enlace del repositorio backend. Interpreta el segundo apartado como el enlace del frontend, dejando constancia de esta observación.

Utilizaremos un repositorio único y enlaces directos a las dos carpetas.

Enlaces previstos:

Repositorio completo:

https://github.com/naomisanchez-coder/LAB15Web-MiniMarketplace

Backend:

https://github.com/naomisanchez-coder/LAB15Web-MiniMarketplace/tree/main/backend-marketplace

Frontend:

https://github.com/naomisanchez-coder/LAB15Web-MiniMarketplace/tree/main/frontend-marketplace

Comprueba que existan antes de reportarlos como entregados.

No incluyas conclusiones ni credenciales privadas en ENTREGA-LAB15.md.

# 21. CINCO CONCLUSIONES EXCLUSIVAMENTE PARA MI WORD

La página 17 del laboratorio solicita cinco conclusiones.

Al finalizar las actividades, redacta exactamente cinco conclusiones:

- En primera persona.
- Con lenguaje académico y natural.
- Específicas respecto a lo realizado.
- Basadas en los resultados reales.
- Explicando los conocimientos adquiridos.
- Mencionando problemas resueltos y aprendizajes.
- Incluyendo una valoración crítica del trabajo.
- Evitando afirmaciones sobre actividades no completadas.

Puedes abordar los siguientes temas:

1. Conexión de MySQL y Sequelize.
2. Implementación y consumo de endpoints REST.
3. Integración de Next.js con Express.
4. Autenticación, roles y seguridad.
5. Despliegue, CORS y aprendizaje Fullstack, según lo realmente realizado.

Guárdalas exclusivamente en:

`/RUTA_LOCAL/LAB15-Web-Avanzado/CONCLUSIONES-LAB15.txt`

Incluye también las cinco conclusiones en tu respuesta final para que pueda copiarlas directamente.

PROHIBIDO:

- Colocar las conclusiones en README.md.
- Colocar las conclusiones en ENTREGA-LAB15.md.
- Colocar las conclusiones redactadas en prompts.md.
- Publicar las conclusiones académicas en GitHub.

Agrega CONCLUSIONES-LAB15.txt al .gitignore.

Yo misma incorporaré estas conclusiones en mi documento académico.

# 22. SEGURIDAD DEL REPOSITORIO

Antes de realizar el primer commit y durante todo el desarrollo, verifica el .gitignore.

Excluye como mínimo:

```gitignore
node_modules/
.next/
out/
coverage/
.env
.env.*
!.env.example
.DS_Store
*.log
playwright-report/
test-results/
CONCLUSIONES-LAB15.txt
CREDENCIALES-PRUEBA.txt
```

Agrega las exclusiones adicionales que sean necesarias.

Verifica que los archivos .env.example sí puedan publicarse.

No publiques:

- Credenciales de Railway.
- Contraseñas de MySQL.
- JWT_SECRET.
- Tokens de GitHub.
- Tokens de Render.
- Tokens de Vercel.
- Credenciales de los usuarios de evaluación.
- Archivos privados.
- Capturas que expongan información sensible.

Revisa los cambios preparados antes de cada commit.

Publica solamente código, documentación técnica y evidencias seguras.

# 23. GESTIÓN DEL TIEMPO Y PRIORIDADES

Dispongo de menos de 30 minutos.

Organiza la ejecución en el siguiente orden de prioridad:

1. Inicialización Git y estructura del proyecto.
2. Configuración de Railway.
3. Backend siguiendo los códigos originales.
4. Frontend siguiendo los códigos originales.
5. Pruebas y capturas de la actividad guiada.
6. Autenticación y autorización.
7. Categorías e imágenes.
8. Diseño y pruebas finales.
9. Despliegues en Render y Vercel.
10. CORS e integración de producción.
11. Evidencias finales.
12. Documentación y conclusiones.

Aprovecha las tareas independientes para avanzar mientras se configura la infraestructura externa.

Si existe un bloqueo de permisos, herramientas, Railway, Render o Vercel, comunícamelo inmediatamente.

No esperes hasta finalizar todo el código para advertirme sobre un problema de despliegue.

Evita solicitar confirmaciones innecesarias.

Si se requiere una autorización real para acceder a una cuenta, realizar un despliegue o utilizar una herramienta, solicítala correctamente.

No contrates servicios de pago sin autorización.

Prioriza obtener una aplicación funcional y comprobada antes de realizar mejoras visuales adicionales.

# 24. VERIFICACIÓN Y RESPUESTA FINAL

Antes de concluir, compara todos los requerimientos de las 17 páginas del documento original con el trabajo realizado.

Comprueba:

- Que la actividad guiada respete los códigos de mi docente.
- Que estén las capturas del punto 3.9.
- Que las capturas iniciales y finales estén separadas.
- Que las cuatro exigencias de la tarea final estén implementadas.
- Que los roles CUSTOMER y ADMIN funcionen.
- Que el frontend y backend estén realmente conectados.
- Que las operaciones persistan en MySQL.
- Que los despliegues hayan sido comprobados.
- Que CORS esté correctamente configurado.
- Que el README no contenga conclusiones.
- Que las credenciales y conclusiones estén excluidas de Git.
- Que el repositorio público tenga todos los archivos correspondientes.
- Que main y origin/main estén sincronizadas.

Entrégame una respuesta final organizada con:

1. Resumen del desarrollo.
2. Ruta local del proyecto.
3. Tabla de cumplimiento de los requisitos.
4. Resultados reales de pruebas.
5. Cantidad de commits realizados.
6. Cantidad de pushes exitosos.
7. Último hash publicado.
8. Estado de Git.
9. Enlace del repositorio.
10. Enlace directo del backend.
11. Enlace directo del frontend.
12. URL real de Render.
13. URL real de Vercel.
14. Ubicación exacta de todas las evidencias.
15. Ubicación privada de las credenciales de evaluación.
16. Las cinco conclusiones en primera persona.
17. Actividades pendientes o bloqueos reales, si existieran.

Deja los servidores locales funcionando cuando sea posible para que pueda comprobar personalmente la aplicación.

No afirmes que una prueba, captura, commit, push o despliegue fue exitoso si no lo has verificado.

No modifiques mi documento Word, ya que yo misma colocaré las evidencias y conclusiones.

**Comienza inmediatamente con la ejecución real y completa del laboratorio.**
