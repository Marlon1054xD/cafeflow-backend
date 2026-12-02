# Despliegue y rollback — Sprint 4 (SCRUM-31 y SCRUM-32)

**Fecha de revisión:** 2026-12-02  
**Rama de trabajo:** `feature/SCRUM-31-32-despliegue-rollback`  
**Base estable revisada:** `main` en `5646124f8a075d457ebba9f8bb1a1dbf1e58c959`  
**Commit candidato (no desplegado):** `0aa9ac94772cc665ee6437ad119afa6d33c51212`  
**Estado:** configuración preparada; despliegues y ensayo de rollback bloqueados
por falta de proveedor, URLs y credenciales de despliegue.

## Flujo y configuración existentes

- **API:** `npm start` ejecuta `node src/server.js`. El servidor carga y valida
  el entorno, conecta a MongoDB y solo después escucha en `PORT` (3000 por
  defecto). No cambiar este comando.
- **MongoDB:** `MONGODB_URI_TEST` se reserva para `NODE_ENV=test`. Development,
  QA, staging y producción usan `MONGODB_URI`; el secreto debe ser distinto por
  ambiente y apuntar a su base aislada. El código nunca cambia automáticamente
  de base si falta la URI.
- **CORS:** `CORS_ORIGINS` es una lista separada por comas de orígenes completos
  permitidos, sin rutas ni comodines. Debe contener el origen exacto del
  frontend de cada ambiente, por ejemplo `https://qa.example.com`.
- **Frontend:** `frontend/` usa React y Vite. `npm run dev` inicia Vite en
  desarrollo; `npm run build` genera `frontend/dist/`. El cliente HTTP lee
  `VITE_API_BASE_URL` en tiempo de compilación y, si falta, usa
  `http://localhost:3000`. Cualquier variable `VITE_*` queda pública en el
  bundle; no poner secretos allí.
- **Workflow actual:** `.github/workflows/ci.yml` corre en PR a `main` y en
  push a `main`. Ejecuta pruebas del backend con MongoDB efímero, Jest,
  integración, Newman y publica reportes. No construye ni despliega React/API y
  no configura ambientes de GitHub. La última ejecución verde disponible al
  revisar `main` fue la ejecución CI #18, sobre el commit base indicado arriba;
  no es evidencia de despliegue de esta rama.

## Evidencia de verificación de esta rama

- `npm run test:unit`: correcto, 11 suites y 81 pruebas aprobadas.
- En `frontend/`, `npm test -- --runInBand`: correcto, 1 suite y 6 pruebas
  aprobadas; `npm run lint`: correcto.
- En `frontend/`, `npm run build -- --mode qa`: correcto. Se verificó que el
  bundle incluyera la URL de API ficticia `https://qa-api.example.test` definida
  solo durante esa compilación local; no es una URL publicada ni asignada.
- `git diff --check`: correcto.
- No se ejecutó integración con MongoDB, HTTP remoto, smoke test en navegador
  contra Express remoto, workflow de Actions de la rama ni ensayo de rollback.
  Esas pruebas requieren las bases y accesos de hosting aún pendientes.

## Configuración por ambiente

Las plantillas versionadas son `.env.qa.example`, `.env.staging.example`,
`.env.production.example` para la API y `frontend/.env.qa.example`,
`frontend/.env.staging.example`, `frontend/.env.production.example` para Vite.
Son ejemplos con marcadores, no archivos utilizables como secretos.

| Variable | QA | Staging | Producción |
| --- | --- | --- | --- |
| `NODE_ENV` | `qa` | `staging` | `production` |
| `PORT` | Puerto asignado por el host; `3000` local | Puerto asignado por el host; `3000` local | Puerto asignado por el host; `3000` local |
| `MONGODB_URI` | Secreto QA → base `cafeflow_qa` | Secreto staging → base `cafeflow_staging` | Secreto producción → base `cafeflow` |
| `JWT_SECRET` | Secreto único de QA | Secreto único de staging | Secreto único de producción |
| `JWT_EXPIRES_IN` | `1h` salvo política del equipo | `1h` salvo política del equipo | `1h` salvo política del equipo |
| `CORS_ORIGINS` | Origen HTTPS real del frontend QA | Origen HTTPS real del frontend staging | Origen HTTPS real del frontend de producción |
| `VITE_API_BASE_URL` | URL HTTPS real de API QA | URL HTTPS real de API staging | URL HTTPS real de API de producción |

En cada proveedor, guardar las variables de backend en el gestor de secretos o
configuración privada **del ambiente correspondiente**. No subir `.env` reales,
URIs, contraseñas, claves JWT ni credenciales de prueba. Configurar URI y
usuarios MongoDB independientes con permisos mínimos; nunca compartir la URI
de producción con QA o staging. Si el proveedor requiere un archivo local,
créalo fuera de Git a partir de la plantilla del ambiente.

Vite puede compilar cada destino sin cambiar los scripts existentes:

```powershell
Set-Location frontend
npm ci
npm run build -- --mode qa
npm run build -- --mode staging
npm run build -- --mode production
```

Para cada compilación, define `VITE_API_BASE_URL` en el entorno de build o usa
el archivo local correspondiente (`.env.qa`, `.env.staging` o
`.env.production`). El build debe ejecutarse por separado para cada destino.

## URLs, publicación y acceso a pruebas

No hay URLs de QA, staging o producción registradas en el repositorio ni un
workflow/proveedor de despliegue existente. No se encontró configuración o
credencial de hosting en el entorno de trabajo. Por lo tanto, no se ha
publicado código, no hay una URL comprobable para Karen y no se puede afirmar
que el navegador React haya llamado a una API remota.

| Ambiente | Frontend | API | Base | Versión publicada | Verificación |
| --- | --- | --- | --- | --- | --- |
| QA | Pendiente: falta host/URL | Pendiente: falta host/URL | Debe crearse `cafeflow_qa` | No desplegada | No ejecutada |
| Staging | Pendiente: falta host/URL | Pendiente: falta host/URL | Debe crearse `cafeflow_staging` | No desplegada | No ejecutada |
| Producción | Pendiente: falta host/URL | Pendiente: falta host/URL | `cafeflow` aislada de las otras | No desplegada | No ejecutada |

**Bloqueo para completar SCRUM-31:** el responsable del proyecto debe indicar
el proveedor/plataforma de hosting y conceder al ejecutor acceso de despliegue
a QA, además de proporcionar las URLs públicas de frontend/API y la configuración
privada de MongoDB, JWT y CORS. Después de validar QA, hacen falta permisos y
configuración equivalentes para staging y producción. No enviar secretos por
este documento ni por el PR.

Al habilitar QA, desplegar primero un commit o tag inmutable de esta rama y
completar estas verificaciones antes de promoverlo:

1. Abrir la URL HTTPS del frontend y confirmar que React carga sin error.
2. Solicitar `GET <URL_API_QA>/api/salud`; exigir HTTP 200 y
   `{"estado":"ok","mensaje":"API de CaféFlow funcionando correctamente"}`.
3. En el navegador, comprobar que el catálogo carga desde
   `GET <URL_API_QA>/api/cervezas`; comprobar respuesta de red y que CORS permite
   exactamente el origen del frontend QA. Un `curl` a salud por sí solo no
   demuestra la integración del navegador.
4. Registrar para QA una cuenta de prueba desechable y única; probar login,
   catálogo y, si hay cerveza sembrada, creación/consulta de pedido. Compartir
   con Karen las URLs, SHA/tag realmente desplegado y las instrucciones de
   registro. Enviar cualquier contraseña temporal por un canal privado
   autorizado y eliminar solo los datos de esa cuenta/pedidos al acabar.
5. Guardar enlaces o capturas de la ejecución, sin tokens, contraseñas,
   cabeceras de autorización ni datos personales. Promover el mismo artefacto
   verificado a staging y producción solo con sus aprobaciones.

No se han creado ni recibido datos de prueba remotos; no hay credenciales que
entregar a Karen. No reutilizar las credenciales de Selenium o Newman contra
ambientes compartidos o producción.

## Rollback (SCRUM-32)

**Condición para detener/promover rollback:** cualquiera de las comprobaciones
críticas de frontend, `GET /api/salud`, llamada React→API/CORS, login, catálogo o
pedido falla repetidamente tras el despliegue; también una respuesta 5xx
sostenida, regresión crítica o indicio de corrupción/exposición de datos. En
producción, el responsable de guardia puede iniciar rollback inmediatamente
ante un impacto crítico; no esperar a completar la suite si la disponibilidad
o los datos están en riesgo.

**Versión a restaurar:** el último artefacto/commit/tag estable que completó las
verificaciones del mismo ambiente, registrado antes de cada promoción. El
commit base conocido es `5646124f8a075d457ebba9f8bb1a1dbf1e58c959` (`main`),
pero no se debe asumir que es la versión desplegada actualmente: confirmar el
historial real del proveedor antes de revertir.

**Quién:** la persona responsable de release/operaciones con permiso de
despliegue del ambiente. En producción, informar al responsable de servicio y
obtener la aprobación prevista por el equipo, salvo respuesta de emergencia.
No se dispone aquí de nombres, permisos ni plataforma para ejecutar rollback.

**Protección de datos:** rollback de aplicación no significa restaurar o borrar
la base. Antes de liberar una versión, conservar respaldo/PITR verificable de la
base del ambiente y usar migraciones aditivas compatibles con la versión
anterior. No ejecutar migraciones destructivas junto al release; separar su
retirada para después de la ventana de rollback. Restaurar un snapshot solo con
aprobación del responsable de datos y tras evaluar pérdida de escrituras.

**Procedimiento y comprobación posterior:**

1. Detener la promoción y registrar ambiente, SHA/tag fallido, hora, síntoma y
   responsable; preservar logs sin secretos.
2. En la plataforma autorizada, volver al último artefacto estable de ese
   ambiente y mantener intacta su URI de base. Si el rollback exige revertir
   esquema, detenerse y coordinar un plan de datos aprobado.
3. Esperar que el servicio esté listo; verificar frontend, salud HTTP 200,
   CORS/llamada React→API y flujo crítico afectado. Confirmar que no hay errores
   5xx sostenidos ni pérdida de datos de prueba.
4. Registrar SHA/tag restaurado, verificaciones y resultado; mantener pausada
   la promoción y abrir seguimiento de la causa.

**Ensayo y resultado real:** no ejecutado. QA y staging no tienen hosts ni
credenciales configurados, así que no existe un entorno seguro para ensayar y
no hay resultado de rollback que registrar como exitoso. Completar el ensayo en
QA al habilitar acceso, registrando la versión inicial, la versión restaurada,
hora, verificaciones y evidencia antes de cerrar SCRUM-32.
