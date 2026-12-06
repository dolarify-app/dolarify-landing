import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  googlePlayRating,
  googlePlayReviews,
  googlePlayReviewsUrl,
} from '../../../../core/data/reviews.data';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-reviews',
  imports: [SectionHeadingComponent, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="reviews" aria-labelledby="reviews-heading">
      <div class="mx-auto max-w-7xl px-6">
        <div class="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div appRevealOnScroll>
            <app-section-heading
              headingId="reviews-heading"
              eyebrow="Opiniones verificadas"
              title="Lo que dicen en Google Play"
              subtitle="Comentarios reales de personas que ya usan Dolarify para convertir, presupuestar y preparar sus pagos."
            />
          </div>

          <a
            appRevealOnScroll
            [delay]="80"
            [href]="playUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="glass inline-flex w-fit items-center gap-4 rounded-2xl px-5 py-4 transition-colors hover:border-glass-active"
            aria-label="Ver Dolarify en Google Play: 4,9 de 5 con 13 opiniones"
          >
            <span class="font-display text-3xl font-bold text-gold-light">
              {{ formattedScore }}
            </span>
            <span class="flex flex-col">
              <span class="flex items-center gap-0.5 text-gold-light" aria-hidden="true">
                @for (star of stars; track star) {
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"
                    />
                  </svg>
                }
              </span>
              <span class="text-xs fg-muted">{{ rating.count }} opiniones · Google Play</span>
            </span>
          </a>
        </div>

        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          @for (review of reviews; track review.author; let i = $index) {
            <figure
              appRevealOnScroll
              [delay]="i * 60"
              class="glass flex h-full flex-col rounded-2xl p-6"
            >
              <div
                class="flex items-center gap-0.5 text-gold-light"
                role="img"
                [attr.aria-label]="review.rating + ' de 5 estrellas'"
              >
                @for (star of stars; track star) {
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    [class.opacity-25]="star > review.rating"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"
                    />
                  </svg>
                }
              </div>

              <blockquote class="mt-4 flex-1 text-sm leading-relaxed fg-secondary">
                “{{ review.text }}”
              </blockquote>

              <figcaption class="mt-5 flex items-center gap-3 border-t border-glass pt-4">
                <span
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface font-display text-sm font-bold text-gold-light"
                  aria-hidden="true"
                >
                  {{ review.author.charAt(0) }}
                </span>
                <span class="min-w-0">
                  <span class="block truncate text-sm font-semibold fg">{{ review.author }}</span>
                  <span class="block text-xs fg-muted">{{ review.date }} · Google Play</span>
                </span>
              </figcaption>
            </figure>
          }
        </div>

        <p class="mt-6 text-center text-xs fg-muted">
          Opiniones publicadas en la ficha de Google Play.
          <a
            [href]="playUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="text-gold-light underline underline-offset-2 hover:no-underline"
          >
            Ver todas las opiniones
          </a>
        </p>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `],
})
export class ReviewsComponent {
  protected readonly reviews = googlePlayReviews;
  protected readonly rating = googlePlayRating;
  protected readonly playUrl = googlePlayReviewsUrl;
  protected readonly stars = [1, 2, 3, 4, 5];
  protected readonly formattedScore = googlePlayRating.score.toLocaleString('es-VE', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}
