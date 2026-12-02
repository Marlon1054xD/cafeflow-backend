# Manual técnico - CafeFlow Sprint 4

## Arquitectura

CafeFlow usa React/Vite en `frontend/`, una API Express en `src/` y MongoDB Atlas mediante Mongoose. MongoDB conserva usuarios, cervezas y snapshots históricos de pedidos. Los JWT se mantienen en memoria en el frontend. Cloudinary recibe los avatares desde Express.

```text
frontend/src/
  api/
  auth/
  components/
  pages/
src/
  config/
  controllers/
  middlewares/
  models/
  routes/
  services/
tests/
  unit/
  integration/
  e2e/
docs/
postman/
```

Stack real: Node.js 20.19+ (recomendado 22), Express 5, Mongoose 9, MongoDB Atlas, React 19, Vite 8, Jest, Oxlint, Selenium WebDriver 4, Newman/Postman y Cloudinary.

## Instalación

```powershell
npm ci
Copy-Item .env.development.example .env.development
Set-Location frontend
npm ci
Copy-Item .env.example .env.local
Set-Location ..
npm start
```

En otra terminal:

```powershell
Set-Location frontend
npm run dev
```

## Variables

Backend:

- `PORT`
- `NODE_ENV`
- `MONGODB_URI` o `MONGODB_URI_TEST`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CORS_ORIGINS`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Frontend:

- `VITE_API_BASE_URL`

Las tres variables Cloudinary son secretas y solo se configuran en Render. Esteban debe crear las variables en el servicio backend:

```text
CLOUDINARY_CLOUD_NAME=<valor-entregado-por-Esteban>
CLOUDINARY_API_KEY=<valor-entregado-por-Esteban>
CLOUDINARY_API_SECRET=<valor-entregado-por-Esteban>
CORS_ORIGINS=<URL-verificada-del-frontend>
```

Las plantillas incluyen marcadores sin valores reales. Nunca agregues secretos a `VITE_*`.

## Endpoints SCRUM-38 y SCRUM-39

- `POST /api/auth/register`: registra cliente; rechaza `rol` distinto de cliente.
- `POST /api/auth/login`: devuelve usuario y JWT.
- `GET/PATCH /api/usuarios/me`: perfil propio.
- `PUT /api/usuarios/me/avatar`: multipart JPG/PNG máximo 2 MB.
- `GET/PATCH /api/usuarios/:id`: administración de usuario.
- `GET /api/usuarios`: administración de usuarios.
- `POST/PATCH/DELETE /api/cervezas`: administración del inventario.
- `GET /api/cervezas`: catálogo público.

Contrato completo: [rutas-api.md](./rutas-api.md).

## Datos de prueba

Usa exclusivamente una base desechable. Ejemplo de cuenta cliente:

```text
react-selenium@example.test
react-selenium-password
```

Ejemplo de cerveza:

```text
Lager React Selenium
8500 COP
disponible
```

## Comandos

```powershell
npm run test:unit
npm run test:integration
npm test
npm run test:api
npm run test:e2e

Set-Location frontend
npm test -- --runInBand
npm run lint
npm run build
```

## Registro, rol y sesión

El registro público fuerza `cliente`. Express toma el rol vigente desde MongoDB en cada solicitud autenticada, no confía en el `rol` incluido previamente dentro del JWT para autorizar; por eso el cambio de rol se refleja al iniciar o renovar sesión y al consultar una operación protegida.

Para verificar:

1. Crea cuenta cliente y confirma `POST /api/usuarios/me` con JWT.
2. Llama `POST /api/cervezas` como cliente y confirma `403`.
3. Un admin cambia el rol del usuario.
4. El usuario vuelve a iniciar sesión y repite la operación.

## Eliminación de inventario

`DELETE /api/cervezas/:id` elimina solo el documento del catálogo. Los pedidos guardan `nombre` y `precioUnitario` dentro de cada item, por lo que conservarlos no depende de que la cerveza siga existiendo.

## Despliegue

- Rama de integración: `develop`.
- Rama destino de PR: `develop`.
- Render develop -> producción: [guía de despliegue y rollback de Esteban](./despliegue-rollback-sprint4.md).
- URL de Producción, capturas y evidencia de despliegue: **pendientes** por proveedor y credenciales.
- Rollback: seguir la guía enlazada y restaurar el commit anterior o servicio Render anterior sin borrar datos MongoDB.
