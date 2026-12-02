# Información pendiente de Esteban para ejecutar QA/UAT

Solicitar por canal de equipo autorizado; **no pedir secretos en este documento, chat, PR ni archivos versionados**.

## Despliegues y versiones

| Ambiente Render | Frontend | API | SHA/tag real desplegado | Estado |
|---|---|---|---|---|
| QA | URL HTTPS exacta y servicio asociado | URL HTTPS exacta | Commit/tag y fecha/hora de despliegue | Pendiente |
| Staging | URL HTTPS exacta y servicio asociado | URL HTTPS exacta | Commit/tag y fecha/hora de despliegue | Pendiente |
| Producción | URL HTTPS exacta y servicio asociado | URL HTTPS exacta | Commit/tag y fecha/hora de despliegue | Pendiente |

Confirmar en cada ambiente, por separado:

1. Si frontend y API están desplegados, saludables y corresponden al mismo SHA/tag aprobado; indicar cómo consultar logs/estado del deploy en Render.
2. URL final del frontend y origen del API (sin credenciales), ruta de salud y CORS/orígenes permitidos.
3. Ambiente/base MongoDB asignada. Confirmar que QA y Staging son aislados de Producción; no enviar URI ni clave.
4. Versiones efectivas de Node, frontend/build, backend y artefacto desplegado.

## Datos y autorizaciones de prueba

1. Instrucciones de alta para una cuenta Cliente desechable y si el registro público está habilitado en QA/Staging.
2. Cuenta Admin de prueba o contacto autorizado para provisionarla; compartir las credenciales solo mediante gestor/canal privado aprobado.
3. Cerveza disponible de prueba (o autorización para crearla y borrarla) y condiciones para probar catálogo/pedido.
4. Cuentas de prueba específicas para verificar cambio de roles y permisos; indicar rol inicial y procedimiento de restauración.
5. Imagen de prueba JPG/PNG no personal para avatar, límite/formato esperado y confirmación de que la configuración de almacenamiento de prueba está operativa.
6. Ventana, autorizador y alcance permitido para UAT en Producción. Especificar explícitamente si se permiten o prohíben registros, cambios de avatar, inventario, roles y pedidos. En ausencia de aprobación, no ejecutar escrituras.
7. Procedimiento autorizado de limpieza para cada dataset y contacto para incidentes durante UAT.

Las plantillas `.env.qa.example`, `.env.staging.example` y `.env.production.example` documentan nombres de variables, no contienen URLs/valores reales ni demuestran despliegue. La guía actual también marca las URLs/servicios Render como pendientes en [despliegue/rollback](../despliegue-rollback-sprint4.md).
