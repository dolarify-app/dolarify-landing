import '@angular/compiler';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Injector, PLATFORM_ID } from '@angular/core';
import { RatesService } from './rates.service';

function createService(platformId: string): RatesService {
  const injector = Injector.create({
    providers: [{ provide: PLATFORM_ID, useValue: platformId }, RatesService],
  });
  return injector.get(RatesService);
}

const API_PAYLOAD = {
  dolar_bs: '130.45',
  euro_bs: '142.18',
  dolar_binance_bs: '138.92',
  previous_dolar_bs: '129.90',
  previous_euro_bs: null,
  previous_dolar_binance_bs: '139.5',
  bcv_rate_date: '2026-12-01T00:00:00Z',
  p2p_collected_at: '2026-12-01T12:00:00Z',
  is_provisional: true,
};

describe('RatesService', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('parses live rates from /api/rates', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify(API_PAYLOAD), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const service = createService('browser');
    await service.load();

    expect(fetchMock).toHaveBeenCalledWith('/api/rates');
    const live = service.live();
    expect(live?.usdBcv).toBe(130.45);
    expect(live?.eurBcv).toBe(142.18);
    expect(live?.usdtP2p).toBe(138.92);
    expect(live?.bcvDate).toBe('2026-12-01T00:00:00Z');
    expect(live?.p2pDate).toBe('2026-12-01T12:00:00Z');
    expect(live?.isProvisional).toBe(true);
    expect(live?.usdPrevious).toBe(129.9);
    expect(live?.eurPrevious).toBeNull();
    expect(live?.usdtPrevious).toBe(139.5);
  });

  it('stays null when the endpoint is unavailable', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('unavailable', { status: 503 })));

    const service = createService('browser');
    await service.load();

    expect(service.live()).toBeNull();
  });

  it('stays null when the payload has invalid numbers', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify({ ...API_PAYLOAD, dolar_bs: 'not-a-number' }), { status: 200 })),
    );

    const service = createService('browser');
    await service.load();

    expect(service.live()).toBeNull();
  });

  it('does not fetch during SSR', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const service = createService('server');
    await service.load();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(service.live()).toBeNull();
  });
});
