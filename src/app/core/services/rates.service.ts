import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface LiveRates {
  usdBcv: number;
  eurBcv: number;
  usdtP2p: number;
  bcvDate: string | null;
  p2pDate: string | null;
  isProvisional: boolean;
}

interface RatesApiResponse {
  dolar_bs: string;
  euro_bs: string;
  dolar_binance_bs: string;
  bcv_rate_date?: string | null;
  p2p_collected_at?: string;
  is_provisional?: boolean;
}

@Injectable({ providedIn: 'root' })
export class RatesService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly liveRates = signal<LiveRates | null>(null);
  readonly live = this.liveRates.asReadonly();

  async load(): Promise<void> {
    if (!isPlatformBrowser(this.platformId) || this.liveRates() !== null) return;
    try {
      const response = await fetch('/api/rates');
      if (!response.ok) return;
      const data = (await response.json()) as RatesApiResponse;
      const usdBcv = Number(data.dolar_bs);
      const eurBcv = Number(data.euro_bs);
      const usdtP2p = Number(data.dolar_binance_bs);
      if (![usdBcv, eurBcv, usdtP2p].every((n) => Number.isFinite(n) && n > 0)) return;
      this.liveRates.set({
        usdBcv,
        eurBcv,
        usdtP2p,
        bcvDate: data.bcv_rate_date ?? null,
        p2pDate: data.p2p_collected_at ?? null,
        isProvisional: data.is_provisional === true,
      });
    } catch {
      // Offline, local dev, or endpoint unavailable: pages keep their illustrative fallback rates.
    }
  }
}
