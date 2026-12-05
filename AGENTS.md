# AGENTS.md — slotfaig-web

Sitio estático de Slotfaig (Next.js App Router, export estático para GitHub Pages).

- Datos del negocio (correo, versión, tienda, enlaces) solo en `src/config/business.config.ts`.
- Arquitectura por features (`src/features/<feature>/{components,data,lib,schemas,store,api}`);
  `src/app/**/page.tsx` solo compone.
- Nada que necesite servidor: sin Server Actions, cookies, rewrites ni optimización de imágenes
  (ver `node_modules/next/dist/docs/app/guides/static-exports.md`). `cacheComponents` y
  `partialPrefetching` deben quedar apagados con `output: "export"`.
- Imágenes: importarlas desde `src/assets` (el basePath se aplica solo). Rutas a `public/` con
  `publicAsset()`.
- Textos en español rioplatense, como el juego. La privacidad debe coincidir con lo que hace la app.
- Antes de terminar: `npm run format:check && npm run lint && npm run typecheck && npm test` y
  `NEXT_PUBLIC_BASE_PATH=/slotfaig-web npm run build`.
- Componentes shadcn: el CLI no llega a ui.shadcn.com desde algunos entornos; copiar de
  `shadcn-ui/ui` (`apps/v4/registry/new-york-v4/ui/`) y cambiar los imports a `@/lib/utils` y
  `@/components/ui/*`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
