# Slotfaig — sitio web

Sitio oficial de **Slotfaig**, el roguelike slot auto-battler de Froslaud.
Se publica gratis en GitHub Pages: <https://froslaud.github.io/slotfaig-web/>

Páginas:

| Ruta           | Contenido                                                             |
| -------------- | --------------------------------------------------------------------- |
| `/`            | Portada: cómo se juega, héroes, capturas, mapas, novedades, preguntas |
| `/soporte/`    | Ayuda y formulario que arma un correo (sin servidor)                  |
| `/privacidad/` | Política de privacidad (la que pide Google Play)                      |
| `/terminos/`   | Términos y condiciones                                                |

## Cambios comunes (sin programar)

- **Correo, versión, enlaces, estado de la prueba:** `src/config/business.config.ts`.
- **Novedades de cada versión:** `public/data/novedades.json` (la más nueva primero).
- **Textos legales:** `src/features/legal/content/`. Al cambiarlos, actualizá `legal.lastUpdated`
  en `business.config.ts`.
- **Capturas y arte:** `src/assets/` (WebP). Las capturas salen de la carpeta de Play Store del juego.

Cada push a `main` vuelve a publicar el sitio solo (workflow `Publicar en GitHub Pages`).

## Stack

- Next.js 16 (App Router) + TypeScript estricto, exportado como sitio estático (`output: "export"`).
- Tailwind CSS 4 + shadcn/ui (Radix) + Lucide + variables CSS (`src/app/globals.css`).
- Motion para animaciones (respeta "reducir movimiento").
- Zustand (visor de capturas) y TanStack Query (novedades desde JSON validado con Zod).
- React Hook Form + Zod (formulario de soporte).
- Vitest, ESLint y Prettier.

## Arquitectura

```
src/
  app/                 rutas (page.tsx finos que componen features)
  config/              business.config.ts: datos del negocio en un solo lugar
  components/ui/       componentes shadcn/ui
  components/layout/   header, footer, providers
  components/shared/   piezas reutilizables (Reveal, SectionHeading)
  features/
    home/              secciones de la portada
    game/data/         clases, orígenes, héroes y mapas (copia de presentación del juego)
    heroes/            vitrina de héroes con filtro
    gallery/           capturas + visor (store Zustand)
    news/              novedades (TanStack Query + Zod)
    support/           formulario, esquema Zod y armado del mailto
    legal/             página legal + textos de privacidad y términos
  assets/              imágenes y fuentes (importadas: tamaño y blur automáticos)
```

## Desarrollo

```bash
npm ci
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm test && npm run format:check
NEXT_PUBLIC_BASE_PATH=/slotfaig-web npm run build   # genera out/ como en Pages
```

Si algún día se usa un dominio propio, el workflow toma el prefijo que da GitHub Pages
(vacío con dominio propio) y `site.url` de `business.config.ts` se cambia al dominio nuevo.

Las fuentes Cinzel y Source Sans 3 usan la licencia SIL OFL (`src/assets/fonts/`).
