import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { IphoneMockupComponent } from '../../../../shared/components/iphone-mockup/iphone-mockup.component';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

const MIN_PERCENT = 4;
const MAX_PERCENT = 96;

export function clampComparePercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(MAX_PERCENT, Math.max(MIN_PERCENT, Math.round(value)));
}

@Component({
  selector: 'app-theme-compare',
  imports: [IphoneMockupComponent, SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section relative overflow-hidden" id="temas" aria-labelledby="temas-heading">
      <div
        class="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple/10 blur-[150px]"
        aria-hidden="true"
      ></div>

      <div class="mx-auto max-w-7xl px-6">
        <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div appRevealOnScroll>
            <app-section-heading
              headingId="temas-heading"
              eyebrow="Apariencia"
              title="Modo claro y oscuro, a tu manera"
              subtitle="Desliza sobre el teléfono para comparar la misma pantalla en ambos temas. Dolarify recuerda tu elección automáticamente."
            />

            <ul class="mt-8 space-y-4">
              <li class="flex items-start gap-3">
                <span
                  class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span class="text-sm fg-secondary">
                  <strong class="fg">Cambio instantáneo</strong> desde Ajustes, sin reiniciar la app.
                </span>
              </li>
              <li class="flex items-start gap-3">
                <span
                  class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple/15 text-purple-light"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span class="text-sm fg-secondary">
                  <strong class="fg">Contraste cuidado</strong> en ambos temas, también bajo el sol.
                </span>
              </li>
              <li class="flex items-start gap-3">
                <span
                  class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span class="text-sm fg-secondary">
                  <strong class="fg">Widgets a mano:</strong> consulta BCV, USDT y brecha sin abrir la app.
                </span>
              </li>
            </ul>
          </div>

          <div appRevealOnScroll [delay]="120" class="flex flex-col items-center">
            <div class="relative w-[250px] sm:w-[300px]">
              <div
                class="absolute inset-0 -z-10 blur-3xl"
                style="background: radial-gradient(ellipse at center, rgba(245, 158, 11, 0.2), transparent 65%);"
                aria-hidden="true"
              ></div>

              <app-iphone-mockup frameId="theme-compare">
                <div
                  class="group relative h-full w-full cursor-ew-resize touch-pan-y overflow-hidden select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-inset"
                  role="slider"
                  tabindex="0"
                  aria-label="Comparar el modo claro y el modo oscuro de Dolarify"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  [attr.aria-valuenow]="roundedPercent()"
                  aria-valuetext="Modo claro y oscuro"
                  (pointerdown)="onPointerDown($event)"
                  (pointermove)="onPointerMove($event)"
                  (pointerup)="onPointerUp($event)"
                  (pointercancel)="onPointerUp($event)"
                  (keydown)="onKeydown($event)"
                >
                  <img
                    src="screenshots/theme/dark.webp"
                    width="700"
                    height="1518"
                    alt="Dolarify en modo oscuro"
                    class="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    draggable="false"
                    loading="lazy"
                    decoding="async"
                  />
                  <img
                    src="screenshots/theme/light.webp"
                    width="700"
                    height="1518"
                    alt="Dolarify en modo claro"
                    class="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    [style.clip-path]="lightClip()"
                    draggable="false"
                    loading="lazy"
                    decoding="async"
                  />

                  <div
                    class="pointer-events-none absolute inset-y-0 z-20 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-light to-transparent"
                    [style.left.%]="percent()"
                  >
                    <div
                      class="absolute inset-y-0 -left-10 w-10 bg-gradient-to-r from-gold/45 to-transparent [mask-image:radial-gradient(45px_at_left,white,transparent)]"
                      aria-hidden="true"
                    ></div>
                    <div
                      class="absolute top-1/2 z-30 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_4px_10px_rgba(0,0,0,0.35)]"
                      aria-hidden="true"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        class="text-slate-950"
                      >
                        <circle cx="9" cy="5" r="1.6" />
                        <circle cx="9" cy="12" r="1.6" />
                        <circle cx="9" cy="19" r="1.6" />
                        <circle cx="15" cy="5" r="1.6" />
                        <circle cx="15" cy="12" r="1.6" />
                        <circle cx="15" cy="19" r="1.6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </app-iphone-mockup>
            </div>

            <div class="mt-6 flex items-center gap-3 text-xs font-semibold fg-muted">
              <span class="inline-flex items-center gap-1.5 rounded-full border border-glass bg-glass px-3 py-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="text-gold-light"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
                Claro
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-full border border-glass bg-glass px-3 py-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="text-purple-light"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                Oscuro
              </span>
            </div>
            <p class="mt-3 text-center text-[11px] fg-muted">
              Arrastra el control o usa las flechas del teclado.
            </p>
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
export class ThemeCompareComponent {
  private readonly platformId = inject(PLATFORM_ID);
  protected readonly percent = signal(50);
  private dragging = false;

  protected readonly roundedPercent = () => Math.round(this.percent());

  protected lightClip(): string {
    return `inset(0 ${100 - this.percent()}% 0 0)`;
  }

  protected onPointerDown(event: PointerEvent): void {
    this.dragging = true;
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    this.updateFromPointer(event);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.dragging && event.pointerType === 'touch') return;
    this.updateFromPointer(event);
  }

  protected onPointerUp(event: PointerEvent): void {
    this.dragging = false;
    (event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const step = event.shiftKey ? 10 : 4;
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        event.preventDefault();
        this.setPercent(this.percent() - step);
        break;
      case 'ArrowRight':
      case 'ArrowUp':
        event.preventDefault();
        this.setPercent(this.percent() + step);
        break;
      case 'Home':
        event.preventDefault();
        this.setPercent(MIN_PERCENT);
        break;
      case 'End':
        event.preventDefault();
        this.setPercent(MAX_PERCENT);
        break;
    }
  }

  protected setPercent(value: number): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.percent.set(clampComparePercent(value));
  }

  private updateFromPointer(event: PointerEvent): void {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    if (!rect.width) return;
    this.setPercent(((event.clientX - rect.left) / rect.width) * 100);
  }
}
