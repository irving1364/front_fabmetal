# FABMETAL — sitio web

Storefront de FABMETAL (fabmetal.com.pa). Es un fork de la web de KARVEN (`front_medusa`) y usa el mismo backend Medusa;
lo que muestra queda separado por empresa:

- **Productos, carrito y órdenes**: por la llave publicable, que debe estar ligada **solo** al canal de venta FABMETAL.
- **Categorías, colores y proyectos**: por `NEXT_PUBLIC_COMPANY_CODE=fabmetal` (las líneas y colores se marcan para FABMETAL en el admin).

## Variables de entorno

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_MEDUSA_BACKEND_URL` | `https://medusa-production-7bc9.up.railway.app` |
| `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_API_KEY` | llave "FABMETAL Web" (canal FABMETAL) |
| `NEXT_PUBLIC_COMPANY_CODE` | `fabmetal` |
| `NEXT_PUBLIC_SITE_URL` | `https://www.fabmetal.com.pa` |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `STORE_NOTIFICATION_EMAIL` | correo de solicitudes (opcional) |
| `PROJECT_PREVIEW_SECRET` | igual al del backend (vista previa de productos y proyectos) |

## Marca

Datos de contacto, logo y redes en `src/lib/brand.ts`. Paleta, tipografías y radios en `src/app/globals.css`
(los tokens `teal-*` conservan el nombre del fork pero tienen el azul FABMETAL).

## Desarrollo

```bash
npm install
npm run dev
```
