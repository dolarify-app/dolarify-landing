import '@angular/compiler';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Injector, PLATFORM_ID, runInInjectionContext } from '@angular/core';
import { RatesService } from '../../core/services/rates.service';
import { CalculatorComponent } from './calculator.component';

const API_PAYLOAD = {
  dolar_bs: '130.45',
  euro_bs: '142.18',
  dolar_binance_bs: '138.92',
  bcv_rate_date: '2026-12-01T00:00:00Z',
  p2p_collected_at: '2026-12-01T12:00:00Z',
  is_provisional: false,
};

function createComponent(): CalculatorComponent {
  const injector = Injector.create({
    providers: [{ provide: PLATFORM_ID, useValue: 'browser' }, RatesService],
  });
  return runInInjectionContext(injector, () => new CalculatorComponent());
}

describe('CalculatorComponent', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('converts divisa amounts to Bs with live rates', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(API_PAYLOAD), { status: 200 })));

    const component = createComponent();
    component.ngOnInit();
    await component['rates'].load();

    expect(component['activeRates']().isLive).toBe(true);
    expect(component['currency']()).toBe('USD');
    expect(component['resultBs']()).toBeCloseTo(25 * 130.45, 2);

    component['setCurrency']('EUR');
    expect(component['resultBs']()).toBeCloseTo(25 * 142.18, 2);

    component['setCurrency']('USDT');
    expect(component['resultBs']()).toBeCloseTo(25 * 138.92, 2);
  });

  it('falls back to illustrative rates when the endpoint fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('unavailable', { status: 503 })));

    const component = createComponent();
    await component['rates'].load();

    expect(component['activeRates']().isLive).toBe(false);
    expect(component['resultBs']()).toBeCloseTo(25 * component['activeRates']().usd, 2);
  });

  it('converts Bs amounts into the three divisas', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(API_PAYLOAD), { status: 200 })));

    const component = createComponent();
    await component['rates'].load();

    component['setCurrency']('Bs');
    component['onAmountInput']({ target: { value: '1304.5' } } as unknown as Event);

    expect(component['resultBs']()).toBe(1304.5);
    const equivalents = component['bsEquivalents']();
    expect(equivalents.length).toBe(3);
    expect(equivalents[0].value).toBeCloseTo(10, 2); // 1304.5 / 130.45
    expect(equivalents[1].value).toBeCloseTo(1304.5 / 142.18, 2);
    expect(equivalents[2].value).toBeCloseTo(1304.5 / 138.92, 2);
  });

  it('treats empty or invalid amount input as zero', () => {
    const component = createComponent();

    component['onAmountInput']({ target: { value: '' } } as unknown as Event);
    expect(component['amount']()).toBe(0);

    component['onAmountInput']({ target: { value: '-5' } } as unknown as Event);
    expect(component['amount']()).toBe(0);
  });
});
