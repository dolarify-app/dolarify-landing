import '@angular/compiler';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Injector, PLATFORM_ID, runInInjectionContext } from '@angular/core';
import { RatesService } from '../../../../core/services/rates.service';
import { HeroComponent } from './hero.component';

const API_PAYLOAD = {
  dolar_bs: '200',
  euro_bs: '210',
  dolar_binance_bs: '190',
  bcv_rate_date: '2026-12-02T04:00:00Z',
  p2p_collected_at: '2026-12-02T02:30:00Z',
  is_provisional: false,
};

function createComponent(): HeroComponent {
  const injector = Injector.create({
    providers: [{ provide: PLATFORM_ID, useValue: 'browser' }, RatesService],
  });
  return runInInjectionContext(injector, () => new HeroComponent());
}

describe('HeroComponent', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('computes the 100 USD preview from live rates', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(API_PAYLOAD), { status: 200 })));

    const component = createComponent();
    await component['rates'].load();

    expect(component['heroRates']().isLive).toBe(true);
    expect(component['getValueFor'](0)).toBeCloseTo(100 * 200, 2); // VES
    expect(component['getValueFor'](1)).toBe(100); // USD
    expect(component['getValueFor'](2)).toBeCloseTo((100 * 200) / 210, 2); // EUR
    expect(component['getValueFor'](3)).toBeCloseTo((100 * 200) / 190, 2); // USDT
  });

  it('falls back to illustrative constants when the endpoint fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('unavailable', { status: 503 })));

    const component = createComponent();
    await component['rates'].load();

    const rates = component['heroRates']();
    expect(rates.isLive).toBe(false);
    expect(component['getValueFor'](0)).toBeCloseTo(100 * rates.usd, 2);
    expect(component['getValueFor'](1)).toBe(100);
  });
});
