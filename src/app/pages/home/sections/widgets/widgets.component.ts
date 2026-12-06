import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AndroidMockupComponent } from '../../../../shared/components/android-mockup/android-mockup.component';
import { IphoneMockupComponent } from '../../../../shared/components/iphone-mockup/iphone-mockup.component';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

const WIDGET_HIGHLIGHTS = [
  'Todas las tasas: BCV USD, BCV EUR y USDT',
  'Brecha BCV vs. USDT con acceso al detalle',
  'Conversor con tus presets guardados',
  'Tasa en la pantalla bloqueada de iOS',
];

@Component({
  selector: 'app-widgets',
  imports: [
    AndroidMockupComponent,
    IphoneMockupComponent,
    SectionHeadingComponent,
    RevealOnScrollDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section relative overflow-hidden" id="widgets" aria-labelledby="widgets-heading">
      <div
        class="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[140px]"
        aria-hidden="true"
      ></div>

      <div class="mx-auto max-w-7xl px-6">
        <div appRevealOnScroll>
          <app-section-heading
            headingId="widgets-heading"
            eyebrow="Nuevo · Widgets"
            title="Tus tasas, sin abrir la app"
            subtitle="Mira el BCV, el Euro, el USDT y la brecha directo en tu pantalla de inicio o de bloqueo. Se actualizan solos, muestran la hora de la última actualización y conservan las tasas guardadas sin conexión."
            [centered]="true"
          />
        </div>

        <div
          appRevealOnScroll
          [delay]="100"
          class="mx-auto mt-12 grid max-w-3xl grid-cols-2 items-end justify-items-center gap-4 sm:gap-10"
        >
          <figure class="flex w-full max-w-[170px] flex-col items-center sm:max-w-[230px]">
            <app-iphone-mockup
              src="screenshots/ios/widgets-bloqueo.webp"
              alt="Widgets de Dolarify en la pantalla bloqueada de iOS"
              frameId="widgets-ios"
            />
            <figcaption class="mt-4 text-center text-[10px] font-semibold fg-muted sm:text-xs">
              iOS · Pantalla bloqueada
            </figcaption>
          </figure>

          <figure class="flex w-full max-w-[170px] flex-col items-center sm:max-w-[230px]">
            <app-android-mockup
              src="screenshots/android/widgets.webp"
              alt="Widgets de Dolarify en la pantalla de inicio de Android"
            />
            <figcaption class="mt-4 text-center text-[10px] font-semibold fg-muted sm:text-xs">
              Android · Pantalla de inicio
            </figcaption>
          </figure>
        </div>

        <ul
          appRevealOnScroll
          [delay]="180"
          class="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3"
        >
          @for (highlight of highlights; track highlight) {
            <li class="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs fg-secondary sm:text-sm">
              <span class="bg-gold h-1.5 w-1.5 rounded-full" aria-hidden="true"></span>
              {{ highlight }}
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `],
})
export class WidgetsComponent {
  protected readonly highlights = WIDGET_HIGHLIGHTS;
}
