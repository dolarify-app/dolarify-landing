# Feature: home-store-refresh (screenshots, frames, widgets, profiles, themes, reviews)

Objective: refresh the landing's app screenshots from the current store studios, reuse the store phone frames in Angular, publish the new payment profiles and widgets, and add three interaction pieces requested from Aceternity references: a light/dark phone comparison, a pointer-following glowing border on feature cards, and real Google Play reviews.
Branch: `main` (repo convention: direct commits; the user runs `npm run deploy`).
Delivery strategy: work-unit commits on `main` (no PR chain).
Test runner: `npm test` (Vitest via `ng test`).

## Specs

- S1 — New store screenshots: iOS showcase uses the 8 screenshots from `mobile-docs/stores/app-store-highlights/assets` (calculadora, presupuesto, pago móvil, marcadores, widgets de bloqueo, tasas/brecha, tendencia, ajustes), converted to ~700px WebP. Android showcase uses 8 from `google-play-highlights/assets` at ~540px WebP. The hero uses the new calculadora screenshot.
- S2 — Store frames in Angular: an `IphoneMockupComponent` reproduces the Dynamic Island SVG frame from `app-store-highlights` (screen offsets, radius, mask) and supports projected content. `AndroidMockupComponent` keeps the `google-play-highlights` frame. Frame colors follow the site theme through CSS classes (`:root.light` overrides), not media-query `dark:` utilities. Mask ids are deterministic per usage (`frameId` input) so SSR and hydration agree.
- S3 — New features published: `Perfiles de Pago Móvil` and `Widgets de tasas` appear in the features bento; the Pago Móvil section describes saved profiles and the simulator button is labelled "Perfiles"; a dedicated widgets section shows the iOS lock-screen and Android home-screen widgets; FAQ, `llms.txt` and SEO title/description mention both.
- S4 — Theme comparison: a new `ThemeCompareComponent` on the home page. It wraps two real captures of the same Ajustes screen (light and dark) inside the iPhone frame and replicates Aceternity's Compare slider: pointer-follow, drag, keyboard arrows/Home/End, `role="slider"`, gold divider glow and white handle. Light capture is clipped with `inset(0 (100-p)% 0 0)`; the handle is clamped to 4–96%.
- S5 — Glowing feature cards: `GlowingEffectDirective` replicates Aceternity's Glowing Effect on the plain bento cards. One document `pointermove` listener per card, rAF-throttled, computes the pointer angle from the card center, sets `--glow-start` / `--glow-active`, and a masked conic border ring draws a gold/purple arc near the pointer. Centered hover is inactive; the wide `om-shine-border` cards keep their existing animation.
- S6 — Real reviews: a reviews section shows the 4 text reviews and the 4.9/13 rating currently published on the Google Play listing, verbatim (including original spelling), with author, localized date, 5-star glyphs and a link to the listing.
- S7 — Theme toggle: the `@omnedia/ngx-theme-toggle` initial state conflicted with the site's default dark theme (first click was a no-op). An inline `index.html` bootstrap seeds `theme=dark` when unset so the first click switches to light and subsequent choices persist.
- S8 — iPhone Duo: a new `IphoneDuoComponent` publishes "La primera app del dólar en Venezuela compatible con iPhone Duo". It uses a `DuoMockupComponent` with the studio's outer, inner-portrait and inner-landscape SVG frames and the real `outer-02-widgets`, `inner-01-calculadora` and `inner-05-pago-movil-landscape` screenshots (WebP). FAQ and `llms.txt` state the compatibility.

## Tasks

- T1 — S1,S2 — inline — DONE — assets converted and referenced from showcase/hero; `ng build` clean.
- T2 — S3 — inline — DONE — widgets section, feature cards, Pago Móvil copy, FAQ and SEO updated.
- T3 — S4 — inline — DONE — light/dark captures (status bar injected to match the frame), `clampComparePercent` unit spec.
- T4 — S5 — inline — DONE — directive + CSS ring; verified in the browser on dark and light cards at an edge hover.
- T5 — S6 — inline — DONE — Google Play reviews extracted from the live listing (13 total ratings, 4 text reviews).
- T6 — S7 — inline — DONE — inline bootstrap + verified first click switches to light.
- T7 — S1–S7 — inline — DONE — `ng build` and `ng test` pass (25/25); visual checks at 1440×1000 and 390×844 in dark and light site themes.
- T8 — S8 — inline — DONE — Duo component, section, assets, FAQ/llms; `ng build` and 25/25 tests pass; desktop visual check at 1440×1000.

## Log

- L1 (2026-12-06, user): "Me gustaria actualizar la pagina web con las nuevas imagenes de la tienda. Aqui tienes todos los highligh s '/Users/leonardohernandez/Desktop/Trabajo/Lyon incode/dolarify/mobile-docs/stores/app-store-highlights' '/Users/leonardohernandez/Desktop/Trabajo/Lyon incode/dolarify/mobile-docs/stores/google-play-highlights' '/Users/leonardohernandez/Desktop/Trabajo/Lyon incode/dolarify/mobile-docs/stores/iphone-duo-highlights' Tambien no se si seria bueno que reemplaces los bordes de los iphone que tenemo spor lo codigos html que tenemos en esos 3 proyectos, la idea tambien es que publiques las nuevas funcionalidades de los perfiles de pago y los widgets que ahora etan disponibles."
- L2 (2026-12-06, user): "me gustaria que vieras este componente en el browser y ver como lo podemos replicar en algunos componentes que tenemos en la pagina https://ui.aceternity.com/live-preview/3d-pin-demo" — reviewed but not shipped; the glowing border already covers feature-card motion.
- L3 (2026-12-06, user): "coloca una seccion de thema blanco y negro con un telefono donde pueda interactuar con el thema blanco y negro, metete en el browser y replica el componente ve como funciona https://ui.aceternity.com/live-preview/compare-demo"
- L4 (2026-12-06, user): "me gusta tabien este efecto, metete en la pagina e intenta replicarlo, puede funcionar bien para algunos cuadros de features https://ui.aceternity.com/live-preview/glowing-effect-demo"
- L5 (2026-12-06, user): "revisa este componente tambien y anade una seccion de comentarios, usa comentarios reales, https://play.google.com/store/apps/details?id=ve.lyonincode.dolarify&hl=es_VE metete en el dolarify de play store y ve los comentarios, extarelos de ahi."
- L6 (2026-12-06, evidence): Play listing shows 4.9 / 13 opiniones, 500+ descargas, 11 five-star and 1 four-star rating; the 4 text reviews used are Alejandro Duarte (12 May), Carmelo Jesus Naim Arcoiza (13 Jul), Cristian Nazareth Moya Centeno (24 May) and Mairim Leal (9 Jun). Overall rating repeated on the page as 4.9.
- L7 (2026-12-06, evidence): `ng build` prerenders 5 routes; `ng test --watch=false` 9 files / 25 tests pass. Browser checks: iPhone frame masks resolve (`iphone-screen-mask-hero`, `-widgets-ios`, `-theme-compare`); compare slider moved to 20% on pointer hover; glow arc visible at a card edge in dark and light; both store frames render in the widgets section.
- L8 (2026-12-06, note): the `iphone-duo-highlights` frame was reviewed but not used on the landing; it targets the foldable store listing. The exported highlight PNGs stay as store assets; the landing uses the raw screenshots inside the Angular frames.
- L9 (2026-12-06, user): "Coloca en la pagina una seccion nueva sobre el iphone duo, coloca que es la primer aplicacion del dolar en venezuela compatible con iphone duo, y coloca los mockups screenshots del iphone duo, con eso terminamos, haces commits y push , y luego deploy! haz git flow release a main."
- L10 (2026-12-06, evidence): Duo section added after the showcase; `DuoMockupComponent` renders the three studio frames with the real outer-02 widgets, inner-01 calculadora and inner-05 Pago Móvil landscape captures. `ng build` prerenders 5 routes and `ng test --watch=false` passes 25/25. Release `v1.4.0` prepared on `release/1.4.0` under git flow (`main`/`develop`), pushed, and deployed with `npm run deploy`.
