# Matriz Smoke y Sanity — SCRUM-33

**Ejecutora:** Karen Coetata  
**Última revisión local:** 2026-12-02  
**Base de fuente inspeccionada:** commit `75ffed355df779d3cea9f29019160dc6fe4453bc`; cambios QA locales sin commit  
**Versión desplegada:** sin confirmar. No hay URLs ni despliegues de QA, Staging o Producción registrados en el repositorio.

Estados: `BLOQUEADO` = falta una precondición identificada; `PENDIENTE` = requiere autorización/ejecución en el ambiente. Ningún resultado observado se sustituye por el esperado.

## Smoke y sanity por ambiente

| ID | Ambiente | URL | Versión | Fecha | Rol | Pasos | Resultado esperado | Resultado observado | Estado | Evidencia |
|---|---|---|---|---|---|---|---|---|---|---|
| SMK-QA-01 | QA | Frontend: por confirmar con Esteban | Publicación no disponible | — | Público | Abrir la URL HTTPS; esperar carga de la aplicación; comprobar ausencia de error de carga. | La aplicación React abre y permite llegar a Login. | No ejecutado; URL de QA no está registrada y no se reporta despliegue. | BLOQUEADO | [despliegue/rollback](../despliegue-rollback-sprint4.md) |
| SMK-QA-02 | QA | API: `GET <URL_API_QA>/api/salud` | Publicación no disponible | — | Público | Enviar GET sin autenticación. | HTTP 200 y JSON de salud con `estado: ok`. | No ejecutado; falta URL/API QA. | BLOQUEADO | [despliegue/rollback](../despliegue-rollback-sprint4.md) |
| SMK-QA-03 | QA | Frontend y API QA: por confirmar | Publicación no disponible | — | Cliente de prueba | Login autorizado; abrir catálogo; comprobar respuesta de catálogo y cerveza de prueba. | Login correcto y catálogo visible con datos del ambiente de QA. | No ejecutado; faltan servicios y cuenta de prueba autorizada. | BLOQUEADO | [solicitud a Esteban](solicitud-esteban.md) |
| SNY-QA-04 | QA | `/perfil` en frontend QA | Publicación no disponible | — | Cliente y Admin de prueba | Subir imagen JPG/PNG válida; guardar; comprobar avatar en perfil/menú; cerrar sesión y volver a entrar; comprobar persistencia. | Actualización confirmada y avatar persistente tras nueva sesión. | No ejecutado; falta ambiente, cuentas y configuración operativa de avatar. | BLOQUEADO | [solicitud a Esteban](solicitud-esteban.md) |
| SMK-STG-01 | Staging | Frontend: por confirmar con Esteban | Publicación no disponible | — | Público | Abrir la URL HTTPS; comprobar carga de la aplicación. | La aplicación React abre sin error. | No ejecutado; URL de Staging no está registrada y no se reporta despliegue. | BLOQUEADO | [despliegue/rollback](../despliegue-rollback-sprint4.md) |
| SMK-STG-02 | Staging | API: `GET <URL_API_STAGING>/api/salud` | Publicación no disponible | — | Público | Enviar GET sin autenticación. | HTTP 200 y JSON de salud con `estado: ok`. | No ejecutado; falta URL/API Staging. | BLOQUEADO | [despliegue/rollback](../despliegue-rollback-sprint4.md) |
| SMK-STG-03 | Staging | Frontend y API Staging: por confirmar | Publicación no disponible | — | Cliente de prueba | Login autorizado; abrir catálogo; comprobar cerveza sembrada para pruebas. | Login y carga del catálogo Staging correctos. | No ejecutado; faltan servicios y cuenta de prueba autorizada. | BLOQUEADO | [solicitud a Esteban](solicitud-esteban.md) |
| SNY-STG-04 | Staging | `/perfil` en frontend Staging | Publicación no disponible | — | Cliente y Admin de prueba | Cargar avatar JPG/PNG; recargar perfil y renovar sesión; repetir para Admin. | Avatar visible y persistente para cada rol. | No ejecutado; faltan ambiente, cuentas y datos de prueba. | BLOQUEADO | [solicitud a Esteban](solicitud-esteban.md) |
| SMK-PRD-01 | Producción | Frontend: por confirmar con Esteban | Publicación no disponible | — | Público | Abrir URL pública en modo lectura. | La aplicación carga desde la versión aprobada. | No ejecutado; no hay URL/version desplegada confirmada. | BLOQUEADO | [despliegue/rollback](../despliegue-rollback-sprint4.md) |
| SMK-PRD-02 | Producción | API: `GET <URL_API_PROD>/api/salud` | Publicación no disponible | — | Público | Enviar GET sin autenticación, después de autorización de release. | HTTP 200 y JSON de salud esperado. | No ejecutado; falta URL y autorización operativa. | BLOQUEADO | [solicitud a Esteban](solicitud-esteban.md) |
| SMK-PRD-03 | Producción | Frontend y API Producción: por confirmar | Publicación no disponible | — | Cliente autorizado | Solo login y lectura de catálogo con cuenta aprobada. | Login y catálogo correctos; no crear pedidos ni modificar datos durante smoke. | No ejecutado; sin URL, cuenta ni autorización de acceso. | BLOQUEADO | [solicitud a Esteban](solicitud-esteban.md) |
| SNY-PRD-04 | Producción | `/perfil` en frontend Producción | Publicación no disponible | — | Cliente/Admin autorizados | **No ejecutar carga/actualización** hasta aprobación escrita y cuenta/datos designados. | Solo tras autorización: comprobar actualización y persistencia de avatar. | No se realizaron operaciones en Producción. | BLOQUEADO — autorización requerida | [acta UAT](acta-uat.md) |

## Smoke local ejecutado en esta revisión

| ID | Ambiente | URL | Versión | Fecha | Rol | Pasos | Resultado esperado | Resultado observado | Estado | Evidencia |
|---|---|---|---|---|---|---|---|---|---|---|
| LOC-01 | Local, sin servicios | `http://localhost:3000/api/salud` | Commit `75ffed3` | 2026-12-02 | Público | Comprobar disponibilidad TCP y ejecutar el preflight Selenium local. | API de test responde HTTP 200. | Puerto 3000 no escucha; el preflight terminó con `fetch failed` antes de abrir Chrome o crear fixtures. | BLOQUEADO | [resultados](resultados.md) |
| LOC-02 | Local, sin servicios | `http://localhost:5173` | Commit `75ffed3` | 2026-12-02 | Público | Comprobar disponibilidad TCP de Vite. | Frontend local disponible. | Puerto 5173 no escucha; Selenium no llegó a comprobarlo porque el preflight de API falló primero. | BLOQUEADO | [resultados](resultados.md) |

La versión y fecha de cada ejecución remota deben completarse con el SHA/tag **realmente desplegado** y la hora de ejecución. Las plantillas `.env.*.example` no son URLs ni configuraciones utilizables.
