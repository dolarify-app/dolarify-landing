import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type DuoShape = 'outer' | 'inner' | 'landscape';

@Component({
  selector: 'app-duo-mockup',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="drop-shadow-2xl">
      @switch (shape()) {
        @case ('outer') {
          <svg
            viewBox="0 0 480 682"
            width="480"
            height="682"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="block h-auto w-full"
            role="img"
            [attr.aria-label]="alt()"
          >
            <rect x="0" y="18" width="14" height="646" rx="7" class="duo-frame-hinge" />
            <rect x="476" y="160" width="4" height="58" rx="2" class="duo-frame-edge" />
            <rect x="476" y="238" width="4" height="86" rx="2" class="duo-frame-edge" />
            <path
              d="M8 16C8 8.26801 14.268 2 22 2H402C442.869 2 476 35.1309 476 76V606C476 646.869 442.869 680 402 680H22C14.268 680 8 673.732 8 666V16Z"
              class="duo-frame-edge"
            />
            <path
              d="M12 18C12 11.3726 17.3726 6 24 6H402C440.66 6 472 37.3401 472 76V606C472 644.66 440.66 676 402 676H24C17.3726 676 12 670.627 12 664V18Z"
              class="duo-frame-body"
            />
            <path
              d="M22 26C22 20.4772 26.4772 16 32 16H400C433.137 16 460 42.8629 460 76V606C460 639.137 433.137 666 400 666H32C26.4772 666 22 661.523 22 656V26Z"
              class="duo-frame-screen"
            />
            <image
              [attr.href]="src()"
              x="22"
              y="16"
              width="438"
              height="650"
              preserveAspectRatio="xMidYMid slice"
              [attr.clip-path]="clipUrl()"
            />
            <defs>
              <clipPath [attr.id]="clipId()">
                <path
                  d="M22 26C22 20.4772 26.4772 16 32 16H400C433.137 16 460 42.8629 460 76V606C460 639.137 433.137 666 400 666H32C26.4772 666 22 661.523 22 656V26Z"
                />
              </clipPath>
            </defs>
          </svg>
        }
        @case ('inner') {
          <svg
            viewBox="0 0 500 700"
            width="500"
            height="700"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="block h-auto w-full"
            role="img"
            [attr.aria-label]="alt()"
          >
            <rect x="220" y="0" width="58" height="6" rx="3" class="duo-frame-hinge" />
            <rect x="220" y="694" width="58" height="6" rx="3" class="duo-frame-hinge" />
            <rect x="496" y="180" width="4" height="72" rx="2" class="duo-frame-edge" />
            <rect x="2" y="4" width="494" height="692" rx="46" class="duo-frame-edge" />
            <rect x="6" y="8" width="486" height="684" rx="42" class="duo-frame-body" />
            <rect x="16" y="18" width="466" height="664" rx="32" class="duo-frame-screen" />
            <image
              [attr.href]="src()"
              x="16"
              y="18"
              width="466"
              height="664"
              preserveAspectRatio="xMidYMid slice"
              [attr.clip-path]="clipUrl()"
            />
            <defs>
              <clipPath [attr.id]="clipId()">
                <rect x="16" y="18" width="466" height="664" rx="32" />
              </clipPath>
            </defs>
          </svg>
        }
        @default {
          <svg
            viewBox="0 0 700 500"
            width="700"
            height="500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="block h-auto w-full"
            role="img"
            [attr.aria-label]="alt()"
          >
            <rect x="0" y="220" width="6" height="58" rx="3" class="duo-frame-hinge" />
            <rect x="694" y="220" width="6" height="58" rx="3" class="duo-frame-hinge" />
            <rect x="180" y="0" width="72" height="4" rx="2" class="duo-frame-edge" />
            <rect x="4" y="2" width="692" height="494" rx="46" class="duo-frame-edge" />
            <rect x="8" y="6" width="684" height="486" rx="42" class="duo-frame-body" />
            <rect x="18" y="16" width="664" height="466" rx="32" class="duo-frame-screen" />
            <image
              [attr.href]="src()"
              x="18"
              y="16"
              width="664"
              height="466"
              preserveAspectRatio="xMidYMid slice"
              [attr.clip-path]="clipUrl()"
            />
            <defs>
              <clipPath [attr.id]="clipId()">
                <rect x="18" y="16" width="664" height="466" rx="32" />
              </clipPath>
            </defs>
          </svg>
        }
      }
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
  `],
})
export class DuoMockupComponent {
  readonly shape = input.required<DuoShape>();
  readonly src = input.required<string>();
  readonly alt = input<string>('');
  readonly frameId = input.required<string>();
  protected readonly clipId = computed(() => `duo-screen-${this.frameId()}`);
  protected readonly clipUrl = computed(() => `url(#${this.clipId()})`);
}
