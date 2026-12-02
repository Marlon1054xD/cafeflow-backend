# Manual de usuario - CafeFlow

## Acceso

- URL de Produccion: **pendiente de confirmar y publicar por el equipo de despliegue**.
- Desarrollo local: frontend `http://localhost:5173`; API `http://localhost:3000`.
- Navegadores compatibles: Chrome 120+, Edge 120+, Firefox 120+ y sus versiones actuales.
- Capturas de Produccion: **pendientes hasta que exista una URL y despliegue verificables**.

## Cliente

1. Abre `/registro`, completa nombre, correo y contraseña de 8 caracteres como minimo y crea la cuenta.
2. Abre `/login`, inicia sesion y entra al catálogo.
3. Usa el menú superior: **Mi perfil**, **Cerrar sesión** y, si eres admin, **Administración**.
4. En `/perfil`, selecciona una imagen JPG o PNG de máximo 2 MB y pulsa **Actualizar foto**.
5. El avatar debe aparecer inmediatamente en el menú y debe seguir visible después de cerrar sesión y volver a iniciar.
6. En el catálogo, elige una cerveza disponible, define una cantidad entera positiva y confirma el pedido.
7. Consulta el detalle del pedido y su estado.

Selectores útiles para Selenium:

- Registro: `#register-nombre`, `#register-email`, `#register-password`, `#register-submit`
- Login: `#login-email`, `#login-password`, `#login-submit`, `[data-testid="login-error"]`
- Menú: `#menu-mi-perfil`, `#menu-admin`, `[data-testid="header-avatar"]`
- Perfil: `#avatar-file`, `#avatar-submit`, `[data-testid="avatar-success"]`
- Catálogo: `[data-testid="catalogo"]`, `[data-testid="cerveza-card"]`, `[data-testid="pedir-cerveza"]`
- Pedido: `#pedido-cantidad`, `#pedido-confirmar`, `[data-testid="pedido-detalle"]`

## Administrador

1. Inicia sesión con una cuenta cuyo rol sea `admin`.
2. Abre **Administración** o `/admin`.
3. En Inventario crea nombre, descripción, precio entero COP y disponibilidad.
4. El nuevo producto debe aparecer en el catálogo público inmediatamente después de cargarlo.
5. Elimina productos con su botón. Los pedidos anteriores conservan nombre y precio unitario capturados.
6. En Usuarios edita nombre o cambia el rol entre `cliente` y `admin`.
7. Un cliente no debe ver `/admin`; si llama una ruta administrativa, Express responde `403`.

Selectores útiles para Selenium:

- `#beer-nombre`, `#beer-descripcion`, `#beer-precio`, `#beer-disponible`, `#beer-submit`
- `[data-testid="admin-inventario"]`, `[data-testid="admin-usuarios"]`
- Botón por cerveza: `#beer-eliminar-<id>`
- Usuario: `#user-nombre-<id>`, `#user-rol-<id>`

Pasos de comprobación del cambio de rol:

1. Inicia sesión como admin y cambia a `cliente` la cuenta objetivo.
2. Cierra sesión de la cuenta objetivo e inicia sesión de nuevo.
3. El nuevo JWT se autoriza según el rol actual de MongoDB.
4. Confirma que `/admin` ya no es visible y que las operaciones admin devuelven `403`.
5. Cambia nuevamente a `admin`; el próximo login debe autorizar panel e inventario.

## Errores frecuentes

- `403 No tienes permisos`: la cuenta no tiene rol `admin`.
- `401 Autenticación requerida`: faltó el JWT, venció o la cuenta dejó de existir.
- Error de formato de foto: usa JPG o PNG.
- Foto mayor a 2 MB: reduce el tamaño.
- Correo duplicado: inicia sesión o usa otro correo.
- CORS en desarrollo: agrega el origen exacto a `CORS_ORIGINS`.

## Soporte

Canal acordado por el equipo: **pendiente de publicar**. Hasta entonces, reporta al líder del equipo con nombre de usuario, URL, hora, acción realizada y código HTTP.
