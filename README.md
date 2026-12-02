# Dolarify Landing

Sitio web público de [Dolarify](https://apps.apple.com/ve/app/dolarify/id6763238329) — la calculadora y presupuestos multi-moneda para Venezuela.

**Dominio:** [dolarify.app](https://dolarify.app)
**App:** [iOS](https://apps.apple.com/ve/app/dolarify/id6763238329) · [Android](https://play.google.com/store/apps/details?id=ve.lyonincode.dolarify)

---

## Stack

- **Angular 21.1** con SSR, standalone components, signals y control flow nativo (`@if`/`@for`).
- **Tailwind CSS 4.1** con `@theme` y variables CSS que reflejan el design system mobile.
- **TypeScript estricto** (strict, noImplicitOverride, noPropertyAccessFromIndexSignature).
- **Vitest** para tests.
- **Cloudflare Workers** (wrangler) para deploy: static assets + Worker `/api/rates` con KV y cron.

## Características

- Diseño **glassmorphism** (liquid glass) con dark mode default y toggle a light.
- **Bento grid** de features con miniaturas reales de la app.
- **Carrusel scroll-snap** con screenshots de iOS y grid para Android.
- **Mini-calculadora decorativa** animada en el hero.
- **SEO completo**: Open Graph, Twitter cards, sitemap, robots, deep links a App Store/Play Store.
- **Accesibilidad**: skip link, ARIA, `prefers-reduced-motion`, focus visible, contraste WCAG AA.
- **Performance**: SSR + prerender, WebP en todas las imágenes, lazy loading, fonts con `display=swap`.

---

## Estructura

```
src/
├── app/
│   ├── core/
│   │   ├── services/          # ThemeService, DeviceService, DownloadService, SeoService
│   │   └── data/              # features, faq, rates, showcase, legal (datos estáticos)
│   ├── shared/
│   │   ├── components/        # navbar, footer, glass-card, store-badges, theme-toggle, mesh-bg, section-heading
│   │   └── directives/        # reveal-on-scroll
│   ├── pages/
│   │   ├── home/              # Home con 8 secciones
│   │   ├── download/          # Redirect inteligente a App Store / Play Store
│   │   ├── privacy/           # Política de privacidad
│   │   └── terms/             # Términos de servicio
│   ├── app.ts                 # Shell: skip link + navbar + router-outlet + footer
│   ├── app.config.ts          # Providers: router, hydration, SEO initializer
│   ├── app.routes.ts          # Lazy routes
│   └── app.routes.server.ts   # RenderMode.Prerender
├── worker/                     # Cloudflare Worker: /api/rates (KV cache + cron refresh)
├── public/
│   ├── brand/                 # Logo + app icon
│   ├── screenshots/           # iOS + Android WebP
│   ├── store/                 # App Store + Google Play badges
│   ├── og-image.png           # Open Graph (1200x630)
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── styles.css                 # Design tokens (@theme) + base + glass + mesh
└── index.html                 # SEO defaults, font preconnect, canonical
```

## Comandos

```bash
# Dev server (http://localhost:4200)
npm start

# Build de producción
npm run build

# Tests (Vitest)
npm test

# SSR local
npm run serve:ssr:dolarify-landing
```

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Home con 8 secciones (hero, rates, features, how, showcase iOS, android, FAQ, CTA) |
| `/calculadora-pago-movil` | Simulador de Pago Móvil con tasas en vivo desde `/api/rates` |
| `/download` | Detección de dispositivo y redirect a App Store / Play Store |
| `/privacy` | Política de privacidad |
| `/terms` | Términos de servicio |

## Design System

El proyecto **consume el mismo design system** que la app mobile (`~/Lyon incode/dolarify/dolarify-mobile-app/design-system/MASTER.md`).

Tokens en `src/styles.css`:
- **Dark mode (default)**: fondo `#080b16`, glass `rgba(255,255,255,0.04)`, gold `#f59e0b`, purple `#8b5cf6`.
- **Light mode** (`.light` class): fondo `#f5f5fa`, glass `rgba(255,255,255,0.72)`, gold `#d97706`, purple `#7c3aed`.
- **Brand colors por moneda**: VES `#FCDD09`, USD `#6366F1`, EUR `#3B82F6`, USDT `#26A17B`.
- **Tipografía**: Space Grotesk (headings/numbers) + DM Sans (body).
- **Mesh gradient** animado (purple top + gold bottom) en hero y CTA final.

## Accesibilidad

- Skip link al contenido principal.
- Landmarks semánticos (`<header>`, `<main>`, `<footer>`, `<nav>`).
- Focus visible: outline gold 2px con offset.
- Contraste WCAG AA verificado en ambos modos.
- `prefers-reduced-motion` desactiva mesh flow, animaciones del carrusel y transiciones globales.
- `aria-label` y `aria-hidden` en iconos y elementos decorativos.
- FAQ con `<details>`/`<summary>` accesible por teclado.
- Carousel con `role="tablist"` para dots indicadores.

## Performance

- **Initial bundle**: ~87 kB transfer (gzipped).
- **Lazy routes**: home 8.5 kB, privacy 1.7 kB, terms 1.7 kB, download 1.1 kB.
- **Imágenes**: WebP @ 82% calidad, ancho 600px (iOS) y 400px (Android).
- **Fonts**: Google Fonts con `display=swap` y `preconnect`.
- **SSR + Prerender**: 4 rutas estáticas pre-generadas en build.
- **Sin Tailwind runtime**: solo CSS final con utilities tree-shaken.

## Analytics

Google Analytics 4 vía Firebase (`G-N9XFLN4EV9`). El SDK se carga solo en el navegador (`isPlatformBrowser`), así que el SSR nunca toca `window` ni IndexedDB. Configuración y API en `src/app/core/services/analytics.service.ts`.

| Evento | Cuándo | Parámetros |
| --- | --- | --- |
| `page_view` | Navegación SPA (`NavigationEnd`); el primer load lo reporta Firebase al inicializar | `page_location`, `page_title` |
| `download_click` | Clic en badge App Store / Google Play, o redirect automático en `/download` | `store` (`app_store`, `google_play`), `placement` (`hero`, `cta_final`, `download_page`, `calculator_page`, `auto_redirect`) |
| `pago_movil_use` | Interacción con el simulador de Pago Móvil | `action` (`paste`, `contact`, `copy`) |

Para trackear un evento nuevo: `this.analytics.logEvent('nombre_del_evento', { param: 'valor' })`.

## Deploy a Cloudflare (wrangler)

El sitio se sirve con **Workers Static Assets** (gratis, sin invocaciones para los archivos estáticos) más un Worker solo para `GET /api/rates`.

```bash
# Build + deploy
npm run deploy
```

### API de tasas (`/api/rates`)

El Worker (`worker/index.ts`) expone `GET /api/rates` en el mismo dominio, sirviendo el JSON cacheado en **Workers KV** (binding `RATES`). Un **Cron Trigger** cada 15 min (`triggers.crons`) llama a `https://api.dolarify.app/api/v1/rates` con el header `x-api-key` usando el secreto `DOLARIFY_API_KEY` y guarda la respuesta en KV. La API key nunca entra al repo ni al bundle de Angular: el navegador solo consume mismo origen (`dolarify.app/api/rates`).

Setup inicial (una sola vez):

1. **API key en dolarify-bun**: crear la key del proyecto con **"allow originless"** habilitado — el Cron no envía header `Origin` y sin ese flag el backend responde 403.
2. **Namespace KV**: `npx wrangler kv namespace create RATES` y pegar el `id` en `wrangler.jsonc` (ya configurado).
3. **Secreto**: `npx wrangler secret put DOLARIFY_API_KEY` (pedirá pegar la `dl_live_...`; requiere un primer deploy hecho).
4. **Verificar**: `curl https://dolarify.app/api/rates` debe devolver el JSON de tasas con `Cache-Control: public, max-age=300`.

Sin el secreto montado, `/api/rates` responde 503 y la calculadora muestra valores ilustrativos.

## SEO

- **Open Graph**: tags `og:title`, `og:description`, `og:image`, `og:url`, `og:locale` aplicados por ruta.
- **Twitter cards**: `summary_large_image` con image 1200x630.
- **Sitemap**: `public/sitemap.xml` con 5 rutas.
- **Robots**: `public/robots.txt` permite todo + apunta al sitemap.
- **Canonical**: `https://dolarify.app/` en `index.html`.
- **Deep links**: `apple-itunes-app` y `google-play-app` para smart banner en iOS/Android.
- **Prerender**: cada ruta se prerenderiza en build → HTML estático servido en primer load.

## Licencia

© 2026 Dolarify. Todos los derechos reservados.
