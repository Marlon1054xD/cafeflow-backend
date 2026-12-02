# Evidencia Selenium

| Captura | Flujo | Procedencia |
|---|---|---|
| `login-fallido-aprobado.png` | Login fallido | Resultado anterior reportado por Karen; se conservó. |
| `pedido-cliente-aprobado.png` | Cliente crea y consulta pedido | Resultado anterior reportado por Karen; se conservó. |
| `admin-inventario-aprobado.png` | Admin crea cerveza | Resultado anterior reportado por Karen; se conservó. |
| `admin-roles-aprobado.png` | Admin cambia Cliente a Admin y lo revierte; se verifican acceso y 403 | Captura producida por la prueba nueva, ejecutada localmente contra `cafeflow_test`. |

Las tres capturas preexistentes no se sobrescriben. El runner crea evidencia de éxito solo si el archivo aún no existe.
