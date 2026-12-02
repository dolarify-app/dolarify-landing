interface Env {
  RATES: KVNamespace;
  DOLARIFY_API_KEY: string;
  RATES_API_URL: string;
  ASSETS: Fetcher;
}

const KV_KEY = 'latest';
// Stale rates age out after 24h without a successful upstream refresh.
const KV_TTL_SECONDS = 86400;
const JSON_HEADERS = { 'content-type': 'application/json' };
// KV only refreshes every 15 min (cron), so clients need not re-ask sooner.
const RESPONSE_CACHE_CONTROL = 'public, max-age=900, s-maxage=900';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== '/api/rates') return env.ASSETS.fetch(request);
    if (request.method !== 'GET') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { ...JSON_HEADERS, allow: 'GET' },
      });
    }

    let rates = await env.RATES.get(KV_KEY);
    if (!rates) {
      // Cold start: don't 503 before the first cron run.
      rates = await refreshRates(env);
    }
    if (!rates) {
      return new Response(JSON.stringify({ error: 'Rates unavailable' }), {
        status: 503,
        headers: { ...JSON_HEADERS, 'retry-after': '60' },
      });
    }
    return new Response(rates, {
      headers: { ...JSON_HEADERS, 'cache-control': RESPONSE_CACHE_CONTROL },
    });
  },

  async scheduled(_event: ScheduledEvent, env: Env): Promise<void> {
    await refreshRates(env);
  },
};

async function refreshRates(env: Env): Promise<string | null> {
  if (!env.DOLARIFY_API_KEY) return null;
  const response = await fetch(env.RATES_API_URL, { headers: { 'x-api-key': env.DOLARIFY_API_KEY } });
  if (!response.ok) return null;
  const body = await response.text();
  await env.RATES.put(KV_KEY, body, { expirationTtl: KV_TTL_SECONDS });
  return body;
}
