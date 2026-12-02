# Feature: calculadora-pago-movil (spoke page + live-rates BFF)

Objective: new SEO spoke `/calculadora-pago-movil` with a working currency calculator backed by real Dolarify rates, plus a Cloudflare Worker BFF (`GET /api/rates`) that caches the Bun backend's rates in KV so no API key or upstream URL ever reaches the browser.
Branch: `main` (repo convention: direct commits, user runs `npm run deploy`; no PR flow).
Delivery strategy: work-unit commits on main (repo's ordinary policy — no PR chain).
Test runner: `npm test` (Vitest via `ng test`).

## Specs

- S1 — Same-origin `GET /api/rates`: a Cloudflare Worker serves the latest rates JSON from Workers KV with `Cache-Control: public, max-age=900, s-maxage=900`, matching the 15-minute KV refresh cadence (no point caching fresher than the data can change). A cron trigger (every 15 min) fetches `https://api.dolarify.app/api/v1/rates` with header `x-api-key: $DOLARIFY_API_KEY` and stores the body in KV. Static assets keep being served without invoking the Worker. On a KV cold miss, the fetch handler refreshes once from upstream before answering (503 if upstream also fails).
- S2 — No secrets in the repo or the browser bundle: the API key lives only as the wrangler secret `DOLARIFY_API_KEY`. The upstream URL lives only in Worker server code (`vars.RATES_API_URL`). The frontend only ever calls same-origin `/api/rates`.
- S3 — `RatesService` (browser-only, SSR-safe): fetches `/api/rates`, parses the backend shape (`dolar_bs`, `euro_bs`, `dolar_binance_bs` as decimal strings; `bcv_rate_date`, `p2p_collected_at`, `is_provisional`), and exposes a readonly signal. On any failure it stays `null` and the page falls back to the existing illustrative constants.
- S4 — Page `/calculadora-pago-movil`: interactive calculator (amount + currency USD/EUR/USDT/Bs). Divisa → shows the exact Bs total at the live rate; Bs → shows equivalents in USD/EUR/USDT. Shows the rate used (source + BCV date, provisional badge when applicable) or an "illustrative values" notice in fallback mode. Includes a disclaimer (referential tool) and a CTA to `/download`. Route SEO meta targets the Search Console queries "simulador de pago móvil venezuela" and "calculadora pago movil".
- S5 — Discovery: `/calculadora-pago-movil` added to `public/sitemap.xml` and `public/llms.txt`; prerendered like every other route.

User note (verified in dolarify-bun `src/modules/api-keys/policy.ts`): the cron fetch sends no `Origin`/`Referer`, so the user must create the API key with "allow originless" enabled or the backend rejects it with 403.

## Tasks

- T1 — S1,S2 — inline — DONE — commit 345b7fb — dry-run verified (bindings RATES + RATES_API_URL, 1.59 KiB worker).
- T2 — S3 — inline — DONE — RED observed (module missing) → GREEN (4/4 spec).
- T3 — S4,S5 — inline — DONE — commit 9f73d71 — RED observed → GREEN (4/4 spec); suite 18/18; build 5 prerendered routes.

## Log

- L1 (2026-12-01, user): "entonces creo que si nos conviene montar el api key para que podamos consumir a api.dolarify/api/rates de nuestro backend de bun, y que las personas puedan simular lo mismo de la app pero en la web, y luego si les gusta, asi luego se pueden mudar a la aplicacion movil!" — preceded by: "quizas no deberiamos usar la url publica, la idea es que no nos la roben, si quieres yo creo una api key, y la cacheamos encriptada con cloudflare".
- L2 (2026-12-01, verified evidence): Bun backend live at `https://api.dolarify.app` (unauthenticated `GET /api/v1/rates` returns the expected 401 `Valid API key required`). Auth header: `x-api-key`. Response shape confirmed in `dolarify-bun/src/shared/schemas.ts` (RatesResponse; decimals serialized as strings).
- L3 (2026-12-02, user): "igual creo que cada 5 minutos es mucho, mas que todo cuando el dolar cambia solo una vez al dia entre las 5 y 8 de la noche." Browser cache aligned to the 15-min cron cadence (`max-age=900`); cron stays every 15 min because USDT/Binance P2P moves intraday.
