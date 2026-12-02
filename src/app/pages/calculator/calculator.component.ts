import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgxShineBorderComponent } from '@omnedia/ngx-shine-border';
import { liveRates } from '../../core/data/rates.data';
import { RatesService } from '../../core/services/rates.service';
import { StoreBadgesComponent } from '../../shared/components/store-badges/store-badges.component';

type Currency = 'USD' | 'EUR' | 'USDT' | 'Bs';

interface ActiveRates {
  usd: number;
  eur: number;
  usdt: number;
  isLive: boolean;
}

@Component({
  selector: 'app-calculator',
  imports: [RouterLink, NgxShineBorderComponent, StoreBadgesComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section relative overflow-hidden" aria-labelledby="calculator-heading">
      <div
        class="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[140px]"
        aria-hidden="true"
      ></div>

      <div class="mx-auto max-w-2xl px-6 text-center">
        <p class="text-xs font-semibold uppercase tracking-widest text-gold-light">Calculadora gratuita</p>
        <h1 id="calculator-heading" class="font-display text-3xl font-bold tracking-tight fg md:text-5xl">
          Simulador de Pago Móvil en Venezuela
        </h1>
        <p class="mt-4 text-base fg-secondary md:text-lg">
          Escribe el monto y convierte USD, EUR o USDT a Bolívares con la tasa del BCV y Binance P2P del día.
          Sin registro, directo en tu navegador.
        </p>
      </div>

      <div class="mx-auto mt-10 max-w-xl px-6">
        <om-shine-border
          [gradientColorStart]="'#f59e0b'"
          [gradientColorMiddle]="'#8b5cf6'"
          [gradientColorEnd]="'#34d399'"
          [borderRadius]="'1.25rem'"
          [animationDuration]="'14s'"
          class="block"
        >
          <div class="glass rounded-[1.25rem] p-5 sm:p-6 md:p-8">
            <div class="flex items-center justify-between border-b border-glass pb-4">
              <div class="flex items-center gap-2.5">
                <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-gold/20 text-gold-light">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="12" x2="12" y1="2" y2="22" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </span>
                <span class="font-display text-sm font-bold fg">Dolarify · Calculadora</span>
              </div>

              @if (activeRates().isLive) {
                <span class="inline-flex items-center gap-1.5 rounded-full border border-glass bg-glass px-2.5 py-1 text-[11px] font-medium text-success">
                  <span class="h-1.5 w-1.5 rounded-full bg-success animate-pulse" aria-hidden="true"></span>
                  Tasa en vivo
                </span>
              } @else {
                <span class="inline-flex items-center gap-1.5 rounded-full border border-glass bg-glass px-2.5 py-1 text-[11px] font-medium text-gold-light">
                  <span class="h-1.5 w-1.5 rounded-full bg-gold-light" aria-hidden="true"></span>
                  Valores ilustrativos
                </span>
              }
            </div>

            <div class="mt-5">
              <div class="flex items-center justify-between">
                <label for="calculator-amount" class="text-xs font-medium fg-muted">Monto</label>
                <div class="flex rounded-lg border border-glass bg-surface p-0.5" role="tablist" aria-label="Seleccionar moneda">
                  @for (cur of currencies; track cur) {
                    <button
                      type="button"
                      role="tab"
                      [attr.aria-selected]="currency() === cur"
                      (click)="setCurrency(cur)"
                      class="cursor-pointer rounded-md px-2 py-0.5 text-xs font-semibold transition-all"
                      [class.bg-gold]="currency() === cur && (cur === 'USD' || cur === 'Bs')"
                      [class.text-slate-950]="currency() === cur && (cur === 'USD' || cur === 'Bs')"
                      [class.bg-purple]="currency() === cur && (cur === 'EUR' || cur === 'USDT')"
                      [class.text-white]="currency() === cur && (cur === 'EUR' || cur === 'USDT')"
                      [class.fg-secondary]="currency() !== cur"
                    >
                      {{ cur }}
                    </button>
                  }
                </div>
              </div>

              <div class="relative mt-1">
                <input
                  id="calculator-amount"
                  type="number"
                  min="0"
                  step="0.5"
                  inputmode="decimal"
                  [value]="amount()"
                  (input)="onAmountInput($event)"
                  class="w-full rounded-xl border border-glass bg-surface/70 px-3.5 py-2.5 pr-14 font-display text-base font-bold fg focus:border-glass-active focus:outline-none"
                  aria-label="Monto a convertir"
                />
                <span class="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-xs font-bold fg-muted">
                  {{ currency() }}
                </span>
              </div>
            </div>

            @if (currency() !== 'Bs') {
              <div class="mt-4 rounded-xl border border-glass-active bg-surface/90 p-3.5">
                <span class="text-xs font-medium fg-secondary">Total en Bolívares:</span>
                <p class="font-display text-2xl font-bold tracking-tight text-gold-light glow-text-gold sm:text-3xl">
                  {{ formatNumber(resultBs()) }} <span class="text-sm font-normal fg-secondary">Bs</span>
                </p>
                <p class="mt-2 text-xs fg-muted">
                  1 {{ currency() }} = {{ formatNumber(rateFor()) }} Bs · {{ rateSource() }}
                </p>
                @if (isProvisional()) {
                  <span class="mt-2 inline-flex rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] font-semibold text-gold-light">
                    Tasa provisional BCV
                  </span>
                }
              </div>
            } @else {
              <div class="mt-4 rounded-xl border border-glass-active bg-surface/90 p-3.5">
                <span class="text-xs font-medium fg-secondary">Equivalente en divisas:</span>
                <ul class="mt-2 space-y-2">
                  @for (eq of bsEquivalents(); track eq.code) {
                    <li class="flex items-center justify-between">
                      <span class="text-sm fg-secondary">{{ eq.name }}</span>
                      <span class="font-display text-lg font-bold fg">
                        {{ formatNumber(eq.value) }} <span class="text-xs font-normal fg-muted">{{ eq.code }}</span>
                      </span>
                    </li>
                  }
                </ul>
              </div>
            }
          </div>
        </om-shine-border>

        <p class="mt-6 text-center text-xs fg-muted">
          Cálculo referencial con tasas públicas de referencia. Confirma siempre la tasa con tu banco antes de pagar.
        </p>

        <div class="mt-8 flex flex-col items-center gap-4 text-center">
          <a
            routerLink="/download"
            class="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-display text-sm font-bold text-slate-950 transition-all hover:scale-[1.02] hover:bg-gold-light"
          >
            Lleva la calculadora en tu bolsillo
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" x2="19" y1="12" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <app-store-badges size="md" align="center" placement="calculator_page" />
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class CalculatorComponent implements OnInit {
  private readonly rates = inject(RatesService);

  protected readonly currencies: Currency[] = ['USD', 'EUR', 'USDT', 'Bs'];
  protected readonly currency = signal<Currency>('USD');
  protected readonly amount = signal<number>(25);

  protected readonly activeRates = computed<ActiveRates>(() => {
    const live = this.rates.live();
    if (live) return { usd: live.usdBcv, eur: live.eurBcv, usdt: live.usdtP2p, isLive: true };
    return {
      usd: liveRates.find((r) => r.code === 'USD')?.value ?? 130.45,
      eur: liveRates.find((r) => r.code === 'EUR')?.value ?? 142.18,
      usdt: liveRates.find((r) => r.code === 'USDT')?.value ?? 138.92,
      isLive: false,
    };
  });

  protected readonly rateFor = computed(() => {
    const rates = this.activeRates();
    if (this.currency() === 'EUR') return rates.eur;
    if (this.currency() === 'USDT') return rates.usdt;
    if (this.currency() === 'USD') return rates.usd;
    return 1;
  });

  protected readonly resultBs = computed(() => this.amount() * this.rateFor());

  protected readonly bsEquivalents = computed(() => {
    if (this.currency() !== 'Bs') return [];
    const amount = this.amount();
    const rates = this.activeRates();
    return [
      { code: 'USD', name: 'Dólar BCV', value: amount / rates.usd },
      { code: 'EUR', name: 'Euro BCV', value: amount / rates.eur },
      { code: 'USDT', name: 'USDT Binance P2P', value: amount / rates.usdt },
    ];
  });

  protected readonly isProvisional = computed(() => {
    const live = this.rates.live();
    return live !== null && live.isProvisional;
  });

  ngOnInit(): void {
    void this.rates.load();
  }

  protected setCurrency(currency: Currency): void {
    this.currency.set(currency);
  }

  protected onAmountInput(event: Event): void {
    const value = parseFloat((event.target as HTMLInputElement).value);
    this.amount.set(isNaN(value) || value < 0 ? 0 : value);
  }

  protected formatNumber(value: number): string {
    return value.toLocaleString('es-VE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  protected rateSource(): string {
    const live = this.rates.live();
    const date = this.currency() === 'USDT' ? live?.p2pDate : live?.bcvDate;
    const source = this.currency() === 'USDT' ? 'Binance P2P' : 'BCV';
    if (!date) return source;
    const parsed = new Date(date);
    if (isNaN(parsed.getTime())) return source;
    return `${source} · ${parsed.toLocaleDateString('es-VE', { day: '2-digit', month: 'short', year: 'numeric' })}`;
  }
}
