# Resultados verificables — SCRUM-40 y ejecución QA

**Fecha:** 2026-12-02  
**Rama/commit base:** `feature/SCRUM-33-34-40-qa-final` / `75ffed355df779d3cea9f29019160dc6fe4453bc` (cambios QA sin commit)  
**Entorno local:** Windows, Node.js `v24.14.1`, npm `11.11.0`. Versiones/URLs desplegadas no disponibles.

## Jest, build y lint

| Suite/comando | Resultado | Exit code | Detalle |
|---|---:|---:|---|
| Baseline frontend `npm test -- --runInBand` | PASS | 0 | 1 suite, 6 pruebas originales. |
| Frontend final `npm test -- --runInBand --coverage --coverageDirectory=../docs/qa-sprint4/cobertura/frontend --coverageReporters=text --coverageReporters=json-summary` | PASS | 0 | 1 suite, 9 pruebas: 6 conservadas + 3 nuevas. [Log](ejecuciones/frontend-jest.log) |
| Backend `npm run test:unit -- --coverageReporters=text --coverageReporters=json-summary` | PASS | 0 | 11 suites, 81 pruebas. [Log](ejecuciones/backend-jest.log) |
| Backend URI safety `node node_modules\jest\bin\jest.js --runInBand tests\integration\uri-safety.test.js` | PASS | 0 | 1 suite, 6 pruebas; no requiere MongoDB. |
| Backend top-down salud `node node_modules\jest\bin\jest.js --runInBand tests\integration\top-down\salud.test.js` | PASS | 0 | 1 suite, 1 prueba con servicio stub; no requiere MongoDB. [Log](ejecuciones/health-integration-jest.log) |
| Frontend `npm run lint` | PASS con warning | 0 | Oxlint informa `react(set-state-in-effect)` en `frontend/src/pages/AdminPage.jsx:37`; warning preexistente, no se cambió código de funcionalidad. [Log](ejecuciones/frontend-lint.log) |
| Frontend `npm run build` | PASS | 0 | Vite `8.3.8`; salida construida en `frontend/dist`. [Log](ejecuciones/frontend-build.log) |

Las pruebas nuevas verifican rechazo de sesión sin token, login/retorno de `ProtectedRoute` y bloqueo por rol, y creación de cerveza/cambio de rol en el panel existente `AdminPage`. Las seis pruebas Sprint 3 no se eliminaron ni reemplazaron.

Resultados finales por comando Jest, contando una ejecución final de cada suite y sin sumar reintentos: **14 suites, 97 casos aprobados, 0 fallidos** (frontend 9, backend unitario 81, URI safety 6 y salud top-down 1). Durante las iteraciones, el primer intento ampliado de frontend tuvo 8 aprobadas y 1 fallo del mock de usuario Admin; se corrigió el setup de esa prueba y la ejecución final fue 9/9. Antes de `npm ci`, el intento backend no pudo cargar cinco suites por dependencias ausentes (28 casos de las suites restantes pasaron); después de restaurarlas, el resultado final fue 81/81. Hubo un intento inicial de invocar la suite URI safety con `node --test`, que no es el runner que usa el proyecto (falló al no existir `describe`); al ejecutarla con Jest, pasó 6/6.

## Cobertura Jest

Métricas globales del alcance configurado (`src/**/*.js` para backend; archivos frontend alcanzados por Jest):

| Aplicación | Statements | Branches | Functions | Lines | Artefacto |
|---|---:|---:|---:|---:|---|
| Backend (81 pruebas unitarias) | 62.69% (326/520) | 47.03% (135/287) | 50.00% (39/78) | 62.93% (326/518) | [summary backend](cobertura/backend/coverage-summary.json) |
| Frontend (9 pruebas RTL) | 60.42% (142/235) | 44.44% (68/153) | 64.51% (40/62) | 60.53% (135/223) | [summary frontend](cobertura/frontend/coverage-summary.json) |

La cobertura no representa validación de endpoints remotos. En frontend, `ProfilePage.jsx` y `RegisterPage.jsx` permanecen en 0% en esta suite; avatar y registro siguen como casos UAT bloqueados. En backend, cobertura unitaria con dependencias simuladas no reemplaza integración con MongoDB ni Newman.

## Integración, Newman y Selenium

| Suite | Estado | Exit code | Resultado observado / por qué |
|---|---|---:|---|
| Backend integración Mongo | PASS | 0 | 4 suites, 9/9 pruebas; además 11/11 verificaciones contra MongoDB. Ejecutado localmente en esta actualización usando `.env.test`. [Log](ejecuciones/backend-integration.log) |
| Newman API | REPORTADO POR KAREN | — | Karen informa 41 solicitudes y 123 aserciones, sin fallos. No se repitió esta ejecución: en este entorno no están configuradas las credenciales temporales de Newman; [el log local anterior](ejecuciones/newman.log) refleja un intento bloqueado previo, no el resultado reportado. |
| Selenium login fallido + Cliente + Admin inventario | REPORTADO POR KAREN | — | Karen informa 3/3 aprobadas. Sus capturas existentes se conservaron: [login fallido](evidencias/selenium/login-fallido-aprobado.png), [pedido Cliente](evidencias/selenium/pedido-cliente-aprobado.png), [inventario Admin](evidencias/selenium/admin-inventario-aprobado.png). No se repitieron estos flujos en esta actualización. |
| Selenium cambio de rol Cliente ↔ Admin | PASS | 0 | 1/1 prueba nueva. Cambia el rol desde el panel, valida acceso como Admin, revierte a Cliente y confirma que `GET /api/usuarios` responde 403. [Log](ejecuciones/selenium-admin-roles.log), [captura aprobada](evidencias/selenium/admin-roles-aprobado.png). |
| Smoke/Sanity y UAT remotos | NO EJECUTADOS | — | No hay URLs ni SHA/tag de Render confirmados; cuentas/dataset y autorización pendiente. Producción no fue tocada. |

El nuevo flujo Selenium usa únicamente usuarios temporales y verifica que `MONGODB_URI_TEST` apunte exactamente a `cafeflow_test`. La limpieza elimina pedidos, cerveza y usuarios del fixture, y comprueba que ya no existan antes de cerrar la conexión. La evidencia exitosa se crea sin sobrescribir capturas existentes. La API y Vite se iniciaron temporalmente en `localhost:3001` y `localhost:5174`, y se detuvieron al terminar la ejecución. Producción no fue contactada.

Durante el desarrollo hubo dos fallos del propio test: un método no disponible en el helper Selenium y una espera insuficiente del renderizado de la ruta Perfil. Se corrigieron en los Page Objects. La ejecución final registrada es 1/1, exit code 0; no se identificó un defecto funcional de la aplicación.

La salvaguarda existente se verificó con el host reservado `production.example.invalid`: Selenium lo rechazó antes de HTTP/fixtures (exit code 1 esperado); [log de verificación](ejecuciones/selenium-remote-guard.log).

Los logs generados están en [`ejecuciones/`](ejecuciones/): Jest frontend/backend, integración Mongo, Newman, Selenium, lint y build. El exit code de la nueva prueba de roles está registrado en su log.

## Reproducir

Desde la raíz `cafeflow-backend`:

```powershell
npm ci
npm run test:unit
npm run test:unit -- --coverageReporters=text --coverageReporters=json-summary
```

Desde `frontend`:

```powershell
npm ci
npm test -- --runInBand
npm test -- --runInBand --coverage --coverageDirectory=../docs/qa-sprint4/cobertura/frontend --coverageReporters=text --coverageReporters=json-summary
npm run lint
npm run build
```

Integración, Newman y Selenium requieren configuración local documentada en [`regresion-scrum-28-29.md`](../regresion-scrum-28-29.md) y una DB desechable. No usar credenciales ni datos de Producción. Para repetir solo el nuevo flujo Selenium, con `.env.test` configurado para la base aislada `cafeflow_test`, abre tres terminales PowerShell:

```powershell
# Terminal 1: API de prueba
Set-Location 'C:\Users\USER\Downloads\PROYECTO CAFEFlow\cafeflow-backend'
$env:NODE_ENV = 'test'
$env:PORT = '3001'
$env:CORS_ORIGINS = 'http://localhost:5174'
npm start
```

```powershell
# Terminal 2: frontend de prueba
Set-Location 'C:\Users\USER\Downloads\PROYECTO CAFEFlow\cafeflow-backend\frontend'
$env:VITE_API_BASE_URL = 'http://localhost:3001'
npm run dev -- --host localhost --port 5174 --strictPort
```

```powershell
# Terminal 3: solo el test de cambio de rol
Set-Location 'C:\Users\USER\Downloads\PROYECTO CAFEFlow\cafeflow-backend'
$env:API_BASE_URL = 'http://localhost:3001'
$env:FRONTEND_BASE_URL = 'http://localhost:5174'
npm run test:e2e -- --admin-roles-only
```

El runner genera y limpia sus fixtures temporales y verifica que la base sea exactamente `cafeflow_test`. Las pruebas sin Mongo que sí funcionaron y las suites previamente bloqueadas se pueden comprobar así:

```powershell
node node_modules\jest\bin\jest.js --runInBand tests\integration\uri-safety.test.js
node node_modules\jest\bin\jest.js --runInBand tests\integration\top-down\salud.test.js
npm run test:integration
npm run seed:test-admin
npm run test:api
npm run test:e2e
```

Para Newman, `TEST_ADMIN_EMAIL` y `TEST_ADMIN_PASSWORD` deben ser credenciales exclusivas de prueba. Para Selenium se debe disponer de `MONGODB_URI_TEST`, API y frontend en `localhost`, Chrome y `CORS_ORIGINS=http://localhost:5173`. El runner se niega a operar contra hosts remotos.
