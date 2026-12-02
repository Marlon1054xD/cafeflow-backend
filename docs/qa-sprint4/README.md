# Paquete QA — Sprint 4

Responsable de ejecución: Karen Coetata  
Historias: SCRUM-33, SCRUM-34 y SCRUM-40  
Rama revisada: `feature/SCRUM-33-34-40-qa-final`  
Base de trabajo: `develop`  
Commit base inspeccionado: `75ffed355df779d3cea9f29019160dc6fe4453bc` (cambios QA locales aún sin commit)  
Fecha de revisión local: 2026-12-02

## Alcance y estado

- [Matriz Smoke/Sanity](matriz-smoke-sanity.md): casos y estados separados por QA, Staging y Producción.
- [Acta UAT](acta-uat.md): registro para UAT en Staging y Producción; ninguno se declara ejecutado.
- [Ejecuciones y cobertura](resultados.md): resultados observados, códigos de salida y cobertura Jest.
- [Defectos y bloqueos para Marlon](defectos-scrum-35.md): bloqueos reproducibles separados de defectos funcionales.
- [Datos que debe confirmar Esteban](solicitud-esteban.md): URLs, versión desplegada y cuentas/datos de prueba.
- [Logs de ejecución](ejecuciones/): salidas guardadas de Jest, backend, Newman, Selenium, lint y build.
- [Evidencias Selenium](evidencias/selenium/): tres capturas previas reportadas por Karen, preservadas, y la nueva captura del cambio de rol verificada localmente.
- [Cobertura frontend](cobertura/frontend/coverage-summary.json) y [cobertura backend](cobertura/backend/coverage-summary.json).

La automatización Selenium se limita a `localhost`: crea fixtures aleatorios en una base validada como test y borra solo esos fixtures. No apunta a servicios remotos ni a Producción. No se hicieron escrituras, cambios de rol, cargas de avatar ni pedidos contra datos reales.

## Implementado

- Se conservan las seis pruebas Jest preexistentes y se añaden tres casos RTL para validar token/sesión, redirecciones de `ProtectedRoute` y operaciones de administración.
- Selenium conserva login fallido, el recorrido Cliente y administración de inventario; añade cambio de rol Cliente/Admin con Page Objects y validación de permisos. Sus cuatro capturas se documentan en `evidencias/selenium/`.
- Los comandos, datos semilla y criterios para ejecutar los casos al disponer de ambientes están en las páginas vinculadas.

No se creó commit, push ni Pull Request. Cuando Karen autorice la publicación, el destino documentado es `develop`, no `main`.

## Funcionalidades disponibles en `develop`

- El cambio de Luis Felipe `13c2684` (`SCRUM-26`) implementa el flujo React de pedidos: el Cliente crea un pedido y consulta su detalle. Está presente en el código de la rama y cubierto por las seis pruebas Jest preservadas y el Selenium POM existente.
- El código de `SCRUM-38/39` (`535c7a1`, incluido en `develop`) contiene registro, perfil/avatar, guardas de rol, administración de inventario y gestión de usuarios. El commit registrado figura como Copilot; la autoría de Luis no se infiere de ese commit.
- Los endpoints confirmados en el código incluyen `/api/salud`, `/api/auth/register`, `/api/auth/login`, `/api/usuarios/me/avatar`, `/api/cervezas` y `/api/pedidos`. Esto confirma rutas de código, no URLs desplegadas.
