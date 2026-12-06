import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DuoMockupComponent } from '../../../../shared/components/duo-mockup/duo-mockup.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-iphone-duo',
  imports: [DuoMockupComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section relative overflow-hidden" id="iphone-duo" aria-labelledby="iphone-duo-heading">
      <div
        class="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple/10 blur-[150px]"
        aria-hidden="true"
      ></div>

      <div class="mx-auto max-w-7xl px-6">
        <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div appRevealOnScroll class="lg:col-span-5">
            <span class="mb-3 inline-block rounded-full border border-glass bg-glass px-3 py-1 text-xs font-semibold tracking-widest text-purple-light uppercase">
              Nuevo · iPhone Duo
            </span>
            <h2
              id="iphone-duo-heading"
              class="font-display text-3xl font-bold leading-tight tracking-tight fg md:text-4xl lg:text-5xl"
            >
              La primera app del dólar en Venezuela compatible con
              <span class="text-gold-light">iPhone Duo</span>
            </h2>
            <p class="mt-5 text-base fg-secondary md:text-lg">
              Dolarify se adapta a la pantalla exterior y a la pantalla interior del iPhone Duo.
              Consulta tasas y widgets sin abrirlo, y presupuesta o prepara tu Pago Móvil con más
              espacio.
            </p>

            <ul class="mt-8 space-y-4">
              <li class="flex items-start gap-3">
                <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span class="text-sm fg-secondary">
                  <strong class="fg">Pantalla exterior:</strong> BCV, USDT, brecha y widgets de un vistazo.
                </span>
              </li>
              <li class="flex items-start gap-3">
                <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple/15 text-purple-light" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span class="text-sm fg-secondary">
                  <strong class="fg">Pantalla interior:</strong> más espacio para la calculadora y los presupuestos.
                </span>
              </li>
              <li class="flex items-start gap-3">
                <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span class="text-sm fg-secondary">
                  <strong class="fg">Pago Móvil en horizontal:</strong> todos los datos en una sola vista.
                </span>
              </li>
            </ul>

            <a
              href="/download"
              class="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.02]"
            >
              Descargar Dolarify
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>

          <div appRevealOnScroll [delay]="120" class="lg:col-span-7">
            <div class="grid grid-cols-2 items-end justify-items-center gap-4 sm:gap-6">
              <figure class="flex w-full max-w-[160px] flex-col items-center sm:max-w-[190px]">
                <app-duo-mockup
                  shape="outer"
                  src="screenshots/duo/outer-widgets.webp"
                  alt="Dolarify en la pantalla exterior del iPhone Duo"
                  frameId="duo-outer"
                />
                <figcaption class="mt-3 text-center text-[10px] font-semibold fg-muted sm:text-xs">
                  Pantalla exterior
                </figcaption>
              </figure>

              <figure class="flex w-full max-w-[170px] flex-col items-center sm:max-w-[200px]">
                <app-duo-mockup
                  shape="inner"
                  src="screenshots/duo/inner-calculadora.webp"
                  alt="Dolarify en la pantalla interior del iPhone Duo"
                  frameId="duo-inner"
                />
                <figcaption class="mt-3 text-center text-[10px] font-semibold fg-muted sm:text-xs">
                  Pantalla interior
                </figcaption>
              </figure>
            </div>

            <figure class="mx-auto mt-6 flex w-full max-w-[520px] flex-col items-center">
              <app-duo-mockup
                shape="landscape"
                src="screenshots/duo/inner-pago-movil-landscape.webp"
                alt="Pago Móvil de Dolarify en horizontal en el iPhone Duo"
                frameId="duo-landscape"
              />
              <figcaption class="mt-3 text-center text-[10px] font-semibold fg-muted sm:text-xs">
                Pago Móvil en horizontal
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `],
})
export class IphoneDuoComponent {}
