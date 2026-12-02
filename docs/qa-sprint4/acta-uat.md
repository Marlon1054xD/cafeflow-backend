# Acta UAT final — SCRUM-34

## Datos de la sesión

| Campo | Staging | Producción |
|---|---|---|
| Fecha/hora | Pendiente de agendar | Pendiente de autorización/agendar |
| Responsable de ejecución | Karen Coetata | Karen Coetata |
| Aprobador UAT | Marlon, Scrum Master (por confirmar) | Marlon / responsable de release (por confirmar) |
| Frontend URL | Pendiente de Esteban | Pendiente de Esteban |
| API URL | Pendiente de Esteban | Pendiente de Esteban |
| SHA/tag desplegado | Pendiente de Esteban | Pendiente de Esteban |
| Diferencia de ambiente | Servicio y datos aislados de Producción; comprobar nombre de ambiente en Render | Datos reales; no ejecutar escrituras sin autorización expresa |
| Estado del acta | BLOQUEADA: no hay URLs, despliegue ni cuentas autorizadas | BLOQUEADA: no hay URLs, versión ni autorización para datos reales |

**Esta acta es una plantilla de ejecución, no certifica UAT aprobado.** Completar el resultado observado y adjuntar evidencia obtenida el día de la ejecución. No copiar tokens, contraseñas, cabeceras, PII ni secretos a este archivo.

## Casos de Staging

| ID | Ambiente | URL/versión/fecha | Rol | Pasos y resultado esperado | Resultado observado | Estado | Evidencia |
|---|---|---|---|---|---|---|---|
| UAT-STG-REG-01 | Staging | URL y SHA/tag pendientes; fecha al ejecutar | Visitante | Registrar cliente con correo de prueba único y luego iniciar sesión; debe tener rol Cliente. | No ejecutado. | BLOQUEADO | Sin evidencia |
| UAT-STG-AUTH-02 | Staging | URL y SHA/tag pendientes; fecha al ejecutar | Cliente | Login correcto e incorrecto; verificar sesión válida, mensaje de error y rutas protegidas. | No ejecutado. | BLOQUEADO | Sin evidencia |
| UAT-STG-CAT-03 | Staging | URL y SHA/tag pendientes; fecha al ejecutar | Cliente | Abrir catálogo y verificar nombre/precio/disponibilidad de cerveza de prueba. | No ejecutado. | BLOQUEADO | Sin evidencia |
| UAT-STG-AV-CLI-04 | Staging | URL y SHA/tag pendientes; fecha al ejecutar | Cliente | Actualizar avatar JPG/PNG aprobado; cerrar sesión, reingresar y comprobar persistencia. | No ejecutado. | BLOQUEADO | Sin evidencia |
| UAT-STG-AV-ADM-05 | Staging | URL y SHA/tag pendientes; fecha al ejecutar | Admin de prueba | Actualizar avatar; cerrar sesión, reingresar y comprobar persistencia. | No ejecutado. | BLOQUEADO | Sin evidencia |
| UAT-STG-BEER-06 | Staging | URL y SHA/tag pendientes; fecha al ejecutar | Admin y Cliente | Admin crea cerveza de prueba y Cliente la ve en catálogo; limpiar solo ese recurso según procedimiento aprobado. | No ejecutado. | BLOQUEADO | Sin evidencia |
| UAT-STG-ROLE-07 | Staging | URL y SHA/tag pendientes; fecha al ejecutar | Admin autorizado y cuenta aprobada | Cambiar rol de cuenta de prueba, renovar sesión, validar permisos y restaurar rol inicial. | No ejecutado. | BLOQUEADO | Sin evidencia |
| UAT-STG-ORDER-08 | Staging | URL y SHA/tag pendientes; fecha al ejecutar | Cliente | Crear pedido de prueba y verificar detalle, cantidad, total y estado. | No ejecutado. | BLOQUEADO | Sin evidencia |

## Casos de Producción

Ejecutar únicamente después de autorización expresa de release y confirmación de las cuentas/datos permitidos. En ausencia de aprobación, no crear ni modificar registros.

| ID | Ambiente | URL/versión/fecha | Rol | Pasos y resultado esperado | Resultado observado | Estado | Evidencia |
|---|---|---|---|---|---|---|---|
| UAT-PRD-REG-01 | Producción | URL y SHA/tag pendientes; fecha al ejecutar | Visitante | Registrar cliente de prueba solo si el responsable autoriza escritura; validar rol Cliente y login. | No ejecutado. | BLOQUEADO — autorización requerida | Sin evidencia |
| UAT-PRD-AUTH-02 | Producción | URL y SHA/tag pendientes; fecha al ejecutar | Cliente autorizado | Login correcto e incorrecto en cuenta aprobada; comprobar sesión, error y acceso protegido. | No ejecutado. | BLOQUEADO — acceso/autorización pendiente | Sin evidencia |
| UAT-PRD-CAT-03 | Producción | URL y SHA/tag pendientes; fecha al ejecutar | Cliente autorizado | Consultar catálogo y producto acordado sin modificar inventario. | No ejecutado. | BLOQUEADO — URL/cuenta pendiente | Sin evidencia |
| UAT-PRD-AV-CLI-04 | Producción | URL y SHA/tag pendientes; fecha al ejecutar | Cliente autorizado | Cargar avatar solo con aprobación expresa; comprobar persistencia tras nuevo login. | No ejecutado. | BLOQUEADO — autorización requerida | Sin evidencia |
| UAT-PRD-AV-ADM-05 | Producción | URL y SHA/tag pendientes; fecha al ejecutar | Admin autorizado | Cambiar avatar solo con aprobación expresa; comprobar persistencia tras nuevo login. | No ejecutado. | BLOQUEADO — autorización requerida | Sin evidencia |
| UAT-PRD-BEER-06 | Producción | URL y SHA/tag pendientes; fecha al ejecutar | Admin y Cliente autorizados | Crear cerveza aprobada y comprobar visibilidad; limpiar solo con permiso explícito. | No ejecutado. | BLOQUEADO — escritura requiere aprobación | Sin evidencia |
| UAT-PRD-ROLE-07 | Producción | URL y SHA/tag pendientes; fecha al ejecutar | Admin autorizado y cuenta objetivo aprobada | Cambiar y restaurar rol únicamente sobre cuenta de prueba autorizada; comprobar permisos luego de renovar sesión. | No ejecutado. | BLOQUEADO — autorización requerida | Sin evidencia |
| UAT-PRD-ORDER-08 | Producción | URL y SHA/tag pendientes; fecha al ejecutar | Cliente autorizado | Crear pedido solo con autorización escrita; verificar detalle, cantidad, total y estado. | No ejecutado. | BLOQUEADO — escritura requiere aprobación | Sin evidencia |

## Aprobación y restricciones

- **Staging:** ejecutar luego de recibir URLs, SHA/tag, cuenta de Cliente/Admin y dataset de prueba de Esteban. Usar cuentas/datos no productivos.
- **Producción:** separar del ciclo Staging. Solicitar aprobación expresa del responsable de release y autorización para cada escritura prevista. Si no se aprueba una escritura, dejar ese caso bloqueado; no sustituirlo por datos reales ni marcarlo como aprobado.
- Registrar resultado, navegador, versión visible/desplegada, fecha/hora, responsable y evidencia sanitizada por cada caso.
- Aprobación UAT: pendiente de firmas/comentarios de Karen, Marlon y el responsable autorizado de Producción.
