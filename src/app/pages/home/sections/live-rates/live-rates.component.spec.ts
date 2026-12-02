import '@angular/compiler';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Injector, PLATFORM_ID, runInInjectionContext } from '@angular/core';
import { RatesService } from '../../../../core/services/rates.service';
import { LiveRatesComponent } from './live-rates.component';

const API_PAYLOAD = {
  dolar_bs: '932.0864',
  euro_bs: '1012.29243472',
  dolar_binance_bs: '1067.3',
  previous_dolar_bs: '930.0032',
  previous_euro_bs: '1012.51308390',
  previous_dolar_binance_bs: '1056.5',
  bcv_rate_date: '2026-12-02T04:00:00Z',
  p2p_collected_at: '2026-12-02T02:30:00Z',
  is_provisional: false,
};

function createComponent(): LiveRatesComponent {
  const injector = Injector.create({
    providers: [{ provide: PLATFORM_ID, useValue: 'browser' }, RatesService],
  });
  return runInInjectionContext(injector, () => new LiveRatesComponent());
}

describe('LiveRatesComponent', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('builds live cards with the real change vs the previous rate', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(API_PAYLOAD), { status: 200 })));

    const component = createComponent();
    await component['rates'].load();

    expect(component['isLive']()).toBe(true);
    const cards = component['cards']();
    expect(cards.length).toBe(3);

    expect(cards[0].value).toBe(932.0864);
    expect(cards[0].change).toBeCloseTo(((932.0864 - 930.0032) / 930.0032) * 100, 3);

    expect(cards[1].value).toBe(1012.29243472);
    // The euro went down vs its previous rate: change must be negative.
    expect(cards[1].change).toBeLessThan(0);

    expect(cards[2].value).toBe(1067.3);
    expect(cards[2].change).toBeCloseTo(((1067.3 - 1056.5) / 1056.5) * 100, 3);
  });

  it('falls back to the illustrative cards when the endpoint fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('unavailable', { status: 503 })));

    const component = createComponent();
    await component['rates'].load();

    expect(component['isLive']()).toBe(false);
    const cards = component['cards']();
    expect(cards.length).toBe(3);
    expect(cards[0].name).toBe('Dólar BCV');
    expect(cards[0].value).toBeGreaterThan(0);
    expect(cards[0].source).toBe('BCV');
  });

  it('hides the change indicator when the API has no previous rate', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response(JSON.stringify({ ...API_PAYLOAD, previous_dolar_bs: null, previous_euro_bs: null, previous_dolar_binance_bs: null }), { status: 200 }),
      ),
    );

    const component = createComponent();
    await component['rates'].load();

    const cards = component['cards']();
    expect(cards[0].change).toBeUndefined();
    expect(cards[1].change).toBeUndefined();
    expect(cards[2].change).toBeUndefined();
  });
});
