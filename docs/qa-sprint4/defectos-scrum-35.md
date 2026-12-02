# Registro de defectos reproducibles — SCRUM-35

**Destinatario:** Marlon, Scrum Master  
**Fecha de revisión:** 2026-12-02  
**Alcance:** observaciones reales de esta revisión; diferenciar bloqueo de entorno y defecto de aplicación.

## Defectos funcionales

No se confirmó ningún defecto funcional reproducible. No es posible certificar flujos remotos, avatar, administración o pedidos mientras no se habiliten los ambientes/cuentas indicados.

## Bloqueos reproducibles

| ID | Tipo/prioridad | Evidencia reproducible | Observado | Impacto/acción |
|---|---|---|---|---|
| BLQ-01 | Entorno — bloqueante para integración | `npm run test:integration` con `MONGODB_URI_TEST` y `JWT_SECRET` ausentes; `Test-NetConnection 127.0.0.1 -Port 27017` devuelve `TcpTestSucceeded: False`. | El runner se detiene validando entorno: faltan `MONGODB_URI_TEST`, `JWT_SECRET`; no ejecuta suites de Mongo. | Esteban/infra debe habilitar MongoDB desechable y configuración local segura; no apuntar a Producción. |
| BLQ-02 | Entorno — bloqueante para Newman | `npm run test:api` sin `TEST_ADMIN_EMAIL`/`TEST_ADMIN_PASSWORD`. | Termina con exit code 1 antes de ejecutar Newman; la salida reporta variables obligatorias ausentes. | Proveer cuenta Admin exclusiva para test por canal privado autorizado y arrancar API local contra DB desechable. |
| BLQ-03 | Entorno — bloqueante para Selenium | `npm run test:e2e` con defaults locales; `Test-NetConnection 127.0.0.1 -Port 3000/5173` fallan. | Preflight falla en `http://localhost:3000/api/salud` con `fetch failed`; 0 pruebas de navegador y 0 capturas. | Iniciar API y frontend local con DB test; ejecutar nuevamente el runner. |
| BLQ-04 | Despliegue/acceso — bloqueante para SCRUM-33/34 | Consultar `docs/despliegue-rollback-sprint4.md` y manuales del sprint. | URLs QA/Staging/Producción y SHA/tag desplegados constan como pendientes; no hay cuentas de Karen. | Esteban debe responder [la solicitud de datos](solicitud-esteban.md). Mantener UAT de Producción bloqueado hasta aprobación. |

Los bloqueos de arriba son fallas/precondiciones de ambiente, **no defectos de negocio**. El primer intento del test unitario también detectó dependencias backend locales ausentes; `npm ci` las restauró y la ejecución posterior pasó 11 suites/81 pruebas. No se modificaron manifiestos ni fuentes de funcionalidad.

## Plantilla para nuevos defectos

Registrar únicamente al reproducir:

| Campo | Valor |
|---|---|
| ID / severidad | Pendiente |
| Ambiente / URL / SHA/tag | Pendiente |
| Fecha/hora / navegador / rol | Pendiente |
| Precondiciones y datos no sensibles | Pendiente |
| Pasos numerados | Pendiente |
| Esperado / observado / código HTTP | Pendiente |
| Evidencia sanitizada | Pendiente |
| Reproducibilidad / responsable | Pendiente |
| Estado / referencia asignada por Marlon | Pendiente |
