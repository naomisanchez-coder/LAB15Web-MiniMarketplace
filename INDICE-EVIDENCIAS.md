# Índice de evidencias del Laboratorio 15

Las 29 capturas obligatorias y las tres capturas adicionales enlazadas corresponden a archivos realmente existentes. Las descripciones están redactadas en primera persona para incorporarlas al informe académico.

## Fecha de obtención de la actividad guiada

La versión inicial se conservó en el commit `dfbc3830740879278f7e2f59effe00c966ec1e2a` antes de la ampliación. La conexión Railway estuvo bloqueada en ese momento. Tras resolverla, recuperé el código exacto de ese commit en una copia aislada y ejecuté el backend en `http://localhost:3002` y el frontend en `http://localhost:3003`. Las capturas 09–12 fueron obtenidas durante esta reproducción posterior, sin incorporar usuarios, roles, categorías ni imágenes de la tarea final. No se presentan como capturas obtenidas antes del bloqueo ni se sobrescribieron con vistas finales.

## Registros reales

- [evidencias/02-Pruebas-Backend/ejecucion-http-guiada.txt](evidencias/02-Pruebas-Backend/ejecucion-http-guiada.txt).
- [evidencias/02-Pruebas-Backend/pruebas-unitarias.txt](evidencias/02-Pruebas-Backend/pruebas-unitarias.txt).
- [evidencias/02-Pruebas-Backend/resultados-fase1.json](evidencias/02-Pruebas-Backend/resultados-fase1.json).
- [evidencias/02-Pruebas-Backend/solicitudes-capturadas.json](evidencias/02-Pruebas-Backend/solicitudes-capturadas.json).
- [evidencias/03-Actividad-Guiada/ESTADO.md](evidencias/03-Actividad-Guiada/ESTADO.md).
- [evidencias/03-Actividad-Guiada/reproduccion-guiada.json](evidencias/03-Actividad-Guiada/reproduccion-guiada.json).
- [evidencias/04-Tarea-Final/REPORTE-E2E.txt](evidencias/04-Tarea-Final/REPORTE-E2E.txt).
- [evidencias/04-Tarea-Final/ejecucion-integracion-final.txt](evidencias/04-Tarea-Final/ejecucion-integracion-final.txt).
- [evidencias/04-Tarea-Final/pruebas-backend-final.txt](evidencias/04-Tarea-Final/pruebas-backend-final.txt).
- [evidencias/04-Tarea-Final/registro-ui-real.json](evidencias/04-Tarea-Final/registro-ui-real.json).
- [evidencias/04-Tarea-Final/resultados-integracion-final.json](evidencias/04-Tarea-Final/resultados-integracion-final.json).
- [evidencias/05-Despliegue-Produccion/REPORTE-PRODUCCION-FINAL.txt](evidencias/05-Despliegue-Produccion/REPORTE-PRODUCCION-FINAL.txt).
- [evidencias/05-Despliegue-Produccion/REPORTE-PRODUCCION.txt](evidencias/05-Despliegue-Produccion/REPORTE-PRODUCCION.txt).
- [evidencias/05-Despliegue-Produccion/cors-produccion.json](evidencias/05-Despliegue-Produccion/cors-produccion.json).
- [evidencias/05-Despliegue-Produccion/ejecucion-integracion-produccion.txt](evidencias/05-Despliegue-Produccion/ejecucion-integracion-produccion.txt).
- [evidencias/05-Despliegue-Produccion/resultados-integracion-produccion.json](evidencias/05-Despliegue-Produccion/resultados-integracion-produccion.json).

## Actividad guiada: configuración Railway

| N.º | Archivo y ruta relativa | Actividad y descripción | Resultado real |
|---|---|---|---|
| 01 | [01-mysql-railway.png](evidencias/01-Configuracion-Railway/01-mysql-railway.png)<br>`evidencias/01-Configuracion-Railway/01-mysql-railway.png` | **Configuración MySQL.** En esta evidencia muestro el servicio MySQL configurado en Railway para el laboratorio. | Instancia MySQL online. |
| 02 | [02-tabla-productos-inicial.png](evidencias/01-Configuracion-Railway/02-tabla-productos-inicial.png)<br>`evidencias/01-Configuracion-Railway/02-tabla-productos-inicial.png` | **Tabla inicial.** En esta evidencia muestro los productos originales que se conservaron en MySQL después de la ampliación. La captura fue obtenida cuando la tabla ya incluía CategoryId e ImageUrl; no corresponde al esquema inicial puro. | Productos originales preservados; esquema ya ampliado. |

## Actividad guiada: comprobaciones backend

| N.º | Archivo y ruta relativa | Actividad y descripción | Resultado real |
|---|---|---|---|
| 03 | [03-conexion-backend.png](evidencias/02-Pruebas-Backend/03-conexion-backend.png)<br>`evidencias/02-Pruebas-Backend/03-conexion-backend.png` | **Conexión backend.** En esta evidencia muestro la comprobación del backend y su conexión real con MySQL. | Solicitud real registrada. |
| 04 | [04-get-productos.png](evidencias/02-Pruebas-Backend/04-get-productos.png)<br>`evidencias/02-Pruebas-Backend/04-get-productos.png` | **GET productos.** En esta evidencia consulto el listado de productos mediante la API REST. | Respuesta real de la API. |
| 05 | [05-get-producto-id.png](evidencias/02-Pruebas-Backend/05-get-producto-id.png)<br>`evidencias/02-Pruebas-Backend/05-get-producto-id.png` | **GET por ID.** En esta evidencia consulto un producto existente mediante su identificador. | Consulta individual real. |
| 06 | [06-post-producto.png](evidencias/02-Pruebas-Backend/06-post-producto.png)<br>`evidencias/02-Pruebas-Backend/06-post-producto.png` | **POST.** En esta evidencia creo un producto temporal con una solicitud POST. | Creación registrada en MySQL. |
| 07 | [07-put-producto.png](evidencias/02-Pruebas-Backend/07-put-producto.png)<br>`evidencias/02-Pruebas-Backend/07-put-producto.png` | **PUT.** En esta evidencia actualizo el producto temporal mediante una solicitud PUT. | Actualización persistida. |
| 08 | [08-delete-producto.png](evidencias/02-Pruebas-Backend/08-delete-producto.png)<br>`evidencias/02-Pruebas-Backend/08-delete-producto.png` | **DELETE.** En esta evidencia elimino exclusivamente el producto temporal mediante DELETE. | Eliminación comprobada. |

## Actividad guiada: punto 3.9 de la página 15

| N.º | Archivo y ruta relativa | Actividad y descripción | Resultado real |
|---|---|---|---|
| 09 | [09-pagina-principal-inicial.png](evidencias/03-Actividad-Guiada/09-pagina-principal-inicial.png)<br>`evidencias/03-Actividad-Guiada/09-pagina-principal-inicial.png` | **Inicio guiado.** En esta evidencia muestro el catálogo de la versión guiada conectado a MySQL. | Versión original recuperada desde su commit. |
| 10 | [10-detalle-producto-inicial.png](evidencias/03-Actividad-Guiada/10-detalle-producto-inicial.png)<br>`evidencias/03-Actividad-Guiada/10-detalle-producto-inicial.png` | **Detalle guiado.** En esta evidencia consulto el detalle de un producto en la versión guiada. | Producto real consultado. |
| 11 | [11-panel-administrativo-inicial.png](evidencias/03-Actividad-Guiada/11-panel-administrativo-inicial.png)<br>`evidencias/03-Actividad-Guiada/11-panel-administrativo-inicial.png` | **Administración guiada.** En esta evidencia muestro el panel administrativo de la versión guiada sin autenticación. | Panel original recuperado. |
| 12 | [12-prueba-crud-inicial.png](evidencias/03-Actividad-Guiada/12-prueba-crud-inicial.png)<br>`evidencias/03-Actividad-Guiada/12-prueba-crud-inicial.png` | **CRUD guiado.** En esta evidencia muestro una operación CRUD sobre un registro temporal de la versión guiada. | Operación real sin afectar el catálogo principal. |

## Tarea final: página 16

| N.º | Archivo y ruta relativa | Actividad y descripción | Resultado real |
|---|---|---|---|
| 13 | [13-inicio-sesion.png](evidencias/04-Tarea-Final/13-inicio-sesion.png)<br>`evidencias/04-Tarea-Final/13-inicio-sesion.png` | **Inicio de sesión.** En esta evidencia muestro el formulario de inicio de sesión de NexaMarket. | Formulario visible; accesos probados por separado en E2E. |
| 14 | [14-registro-usuario.png](evidencias/04-Tarea-Final/14-registro-usuario.png)<br>`evidencias/04-Tarea-Final/14-registro-usuario.png` | **Registro.** En esta evidencia muestro el formulario de registro público de usuarios. | Formulario visible; registro CUSTOMER comprobado por HTTP. |
| 15 | [15-catalogo-customer.png](evidencias/04-Tarea-Final/15-catalogo-customer.png)<br>`evidencias/04-Tarea-Final/15-catalogo-customer.png` | **Catálogo CUSTOMER.** En esta evidencia muestro el catálogo después de iniciar sesión como CUSTOMER. | Catálogo real de 10 productos. |
| 16 | [16-filtro-categorias.png](evidencias/04-Tarea-Final/16-filtro-categorias.png)<br>`evidencias/04-Tarea-Final/16-filtro-categorias.png` | **Filtro.** En esta evidencia filtro el catálogo por la categoría Audio. | Dos productos de Audio en la prueba E2E. |
| 17 | [17-detalle-producto-imagen.png](evidencias/04-Tarea-Final/17-detalle-producto-imagen.png)<br>`evidencias/04-Tarea-Final/17-detalle-producto-imagen.png` | **Detalle con imagen.** En esta evidencia consulto el detalle del producto con su imagen local. | Imagen y datos reales visibles. |
| 18 | [18-restriccion-acceso-customer.png](evidencias/04-Tarea-Final/18-restriccion-acceso-customer.png)<br>`evidencias/04-Tarea-Final/18-restriccion-acceso-customer.png` | **Restricción CUSTOMER.** En esta evidencia muestro el bloqueo de acceso al panel administrativo para CUSTOMER. | Redirección o mensaje de restricción verificado por E2E. |
| 19 | [19-panel-admin.png](evidencias/04-Tarea-Final/19-panel-admin.png)<br>`evidencias/04-Tarea-Final/19-panel-admin.png` | **Panel ADMIN.** En esta evidencia muestro el panel de administración después del inicio de sesión como ADMIN. | Acceso ADMIN verificado. |
| 20 | [20-creacion-producto.png](evidencias/04-Tarea-Final/20-creacion-producto.png)<br>`evidencias/04-Tarea-Final/20-creacion-producto.png` | **Crear.** En esta evidencia creo un producto temporal desde el panel administrativo. | Creación persistida y comprobada por E2E. |
| 21 | [21-edicion-producto.png](evidencias/04-Tarea-Final/21-edicion-producto.png)<br>`evidencias/04-Tarea-Final/21-edicion-producto.png` | **Editar.** En esta evidencia actualizo el producto temporal desde la interfaz. | Edición comprobada después de recargar. |
| 22 | [22-eliminacion-producto.png](evidencias/04-Tarea-Final/22-eliminacion-producto.png)<br>`evidencias/04-Tarea-Final/22-eliminacion-producto.png` | **Eliminar.** En esta evidencia elimino el producto temporal y conservo los diez productos principales. | Eliminación real comprobada por E2E. |
| 23 | [23-tablas-mysql-finales.png](evidencias/04-Tarea-Final/23-tablas-mysql-finales.png)<br>`evidencias/04-Tarea-Final/23-tablas-mysql-finales.png` | **Tablas finales.** En esta evidencia muestro las tablas finales del esquema MySQL. | Esquema final disponible. |
| 24 | [24-diseno-responsive.png](evidencias/04-Tarea-Final/24-diseno-responsive.png)<br>`evidencias/04-Tarea-Final/24-diseno-responsive.png` | **Responsive.** En esta evidencia muestro el formulario adaptado a una pantalla móvil. | Viewport de 390 px sin desbordamiento horizontal. |

## Despliegues y verificaciones adicionales

| N.º | Archivo y ruta relativa | Actividad y descripción | Resultado real |
|---|---|---|---|
| 25 | [25-backend-render.png](evidencias/05-Despliegue-Produccion/25-backend-render.png)<br>`evidencias/05-Despliegue-Produccion/25-backend-render.png` | **Render.** En esta evidencia muestro el health del backend desplegado en Render. | HTTP 200 y conexión MySQL operativa. |
| 26 | [26-frontend-vercel.png](evidencias/05-Despliegue-Produccion/26-frontend-vercel.png)<br>`evidencias/05-Despliegue-Produccion/26-frontend-vercel.png` | **Vercel.** En esta evidencia muestro el frontend publicado en Vercel. | Frontend publicado con login HTTP 200. |
| 27 | [27-catalogo-produccion.png](evidencias/05-Despliegue-Produccion/27-catalogo-produccion.png)<br>`evidencias/05-Despliegue-Produccion/27-catalogo-produccion.png` | **Catálogo público.** En esta evidencia muestro el catálogo desde la URL pública de Vercel. | Catálogo público e integración real verificados. |
| 28 | [28-panel-admin-produccion.png](evidencias/05-Despliegue-Produccion/28-panel-admin-produccion.png)<br>`evidencias/05-Despliegue-Produccion/28-panel-admin-produccion.png` | **Administración pública.** En esta evidencia muestro el panel ADMIN desde la aplicación pública. | Login ADMIN y panel públicos verificados. |
| 29 | [29-integracion-produccion.png](evidencias/05-Despliegue-Produccion/29-integracion-produccion.png)<br>`evidencias/05-Despliegue-Produccion/29-integracion-produccion.png` | **Integración pública.** En esta evidencia muestro la conexión del frontend público con el backend y MySQL. | CRUD público persistente y seguridad de sesión verificados. |

## Evidencias adicionales

| N.º | Archivo | Descripción en primera persona | Resultado |
|---|---|---|---|
| 30 | [30-vercel-despliegue-corregido.png](evidencias/05-Despliegue-Produccion/30-vercel-despliegue-corregido.png) | En esta evidencia muestro el despliegue corregido de Vercel después de ajustar la navegación de autenticación. | Despliegue de la corrección disponible. |
| 31 | [31-catalogo-produccion-movil.png](evidencias/05-Despliegue-Produccion/31-catalogo-produccion-movil.png) | En esta evidencia muestro el catálogo público en una pantalla móvil de 390 px. | Sin desbordamiento horizontal global. |
| 32 | [32-admin-produccion-movil.png](evidencias/05-Despliegue-Produccion/32-admin-produccion-movil.png) | En esta evidencia muestro el panel ADMIN público en una pantalla móvil de 390 px. | Sin desbordamiento horizontal global. |

## Verificación y ubicación

Las 29 capturas obligatorias están completas. Los registros diagnósticos de los primeros intentos se conservan por trazabilidad; el resultado definitivo aprobado está en [REPORTE-PRODUCCION-FINAL.txt](evidencias/05-Despliegue-Produccion/REPORTE-PRODUCCION-FINAL.txt). Las pruebas públicas aprobaron 12 comprobaciones funcionales y dos adicionales de diseño móvil.

La carpeta base local es `/Users/naomisanchez/Desktop/LAB15-Web-Avanzado/evidencias/`. Las capturas iniciales, finales y de producción permanecen separadas. No se incluyen contraseñas, tokens ni cadenas de conexión en las evidencias.
