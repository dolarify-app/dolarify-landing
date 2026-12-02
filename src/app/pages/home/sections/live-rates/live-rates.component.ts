import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { NgxShineBorderComponent } from '@omnedia/ngx-shine-border';
import { liveRates, RateSnapshot } from '../../../../core/data/rates.data';
import { RatesService } from '../../../../core/services/rates.service';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

function changePct(current: number, previous: number | null): number | undefined {
  if (previous === null || previous <= 0) return undefined;
  return ((current - previous) / previous) * 100;
}

@Component({
  selector: 'app-live-rates',
  imports: [NgxShineBorderComponent, SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="rates" aria-labelledby="rates-heading">
      <div class="mx-auto max-w-7xl px-6">
        <div appRevealOnScroll>
          <app-section-heading
            headingId="rates-heading"
            [eyebrow]="isLive() ? 'Tasas del día' : 'Vista ilustrativa'"
            title="Monitorea el BCV y USDT al instante en la app"
            [subtitle]="
              isLive()
                ? 'Tasas de referencia del BCV y Binance P2P del día, actualizadas cada 15 minutos. En la app móvil se consultan en tiempo real.'
                : 'Ejemplo visual de las tarjetas de tasas en Dolarify. Dentro de la aplicación móvil se actualizan en tiempo real desde el Banco Central de Venezuela y Binance P2P.'
            "
          />
        </div>

        <div class="mt-12 grid gap-5 md:grid-cols-3" appRevealOnScroll [delay]="100">
          @for (rate of cards(); track rate.code) {
            <om-shine-border
              [gradientColorStart]="rate.source === 'BCV' ? '#f59e0b' : '#34d399'"
              [gradientColorMiddle]="'#8b5cf6'"
              [gradientColorEnd]="'#fbbf24'"
              [borderRadius]="'1rem'"
              [animationDuration]="'10s'"
              class="block"
            >
              <div class="glass relative h-full overflow-hidden rounded-2xl p-6">

                <div class="flex items-center gap-3">
                  <span class="text-2xl" aria-hidden="true">{{ rate.flag }}</span>
                  <div>
                    <p class="font-display text-lg font-semibold fg">
                      {{ rate.name }}
                    </p>
                    <p class="text-xs fg-muted">
                      {{ rate.code }} · {{ rate.source }}
                    </p>
                  </div>
                </div>

                <p class="mt-6 font-display text-4xl font-bold tracking-tight text-gold-light glow-text-gold">
                  {{ rate.value.toFixed(2) }}
                  <span class="text-base font-medium fg-secondary">Bs</span>
                </p>

                @if (rate.change !== undefined) {
                  <p
                    class="mt-2 flex items-center gap-1 text-xs"
                    [class.text-success]="rate.change >= 0"
                    [class.text-danger]="rate.change < 0"
                  >
                    @if (rate.change >= 0) {
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="12"
                        height="12"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                        <polyline points="16 7 22 7 22 13" />
                      </svg>
                    } @else {
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="12"
                        height="12"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                        <polyline points="16 17 22 17 22 11" />
                      </svg>
                    }
                    {{ rate.change >= 0 ? '+' : '' }}{{ rate.change.toFixed(2) }}% vs. tasa anterior
                  </p>
                }
              </div>
            </om-shine-border>
          }
        </div>

        <p class="mt-8 text-center text-xs fg-muted">
          @if (isLive()) {
            Herramienta informativa con tasas de referencia. Confirma siempre la tasa con tu banco antes de pagar.
          } @else {
            Valores ilustrativos de demostración. Para consultar la tasa del día en tiempo real, descarga la app en iOS o Android.
          }
        </p>
      </div>
    </section>
  `,
  styles: [],
})
export class LiveRatesComponent implements OnInit {
  private readonly rates = inject(RatesService);

  protected readonly isLive = computed(() => this.rates.live() !== null);

  protected readonly cards = computed<RateSnapshot[]>(() => {
    const live = this.rates.live();
    if (live) {
      return [
        {
          code: 'USD',
          flag: '🇺🇸',
          name: 'Dólar BCV',
          value: live.usdBcv,
          source: 'BCV',
          change: changePct(live.usdBcv, live.usdPrevious),
        },
        {
          code: 'EUR',
          flag: '🇪🇺',
          name: 'Euro BCV',
          value: live.eurBcv,
          source: 'BCV',
          change: changePct(live.eurBcv, live.eurPrevious),
        },
        {
          code: 'USDT',
          flag: '💲',
          name: 'Tether',
          value: live.usdtP2p,
          source: 'Binance P2P',
          change: changePct(live.usdtP2p, live.usdtPrevious),
        },
      ];
    }
    return liveRates;
  });

  ngOnInit(): void {
    void this.rates.load();
  }
}
