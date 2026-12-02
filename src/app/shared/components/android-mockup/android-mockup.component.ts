import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-android-mockup',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative mx-auto aspect-[380/830] w-full">
      <svg
        [attr.width]="width()"
        [attr.height]="height()"
        viewBox="0 0 380 830"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="pointer-events-none block h-auto w-full max-w-full drop-shadow-xl"
        aria-hidden="true"
      >
        <path
          d="M376 153H378C379.105 153 380 153.895 380 155V249C380 250.105 379.105 251 378 251H376V153Z"
          class="fill-[#E5E5E5] dark:fill-[#404040]"
        />
        <path
          d="M376 301H378C379.105 301 380 301.895 380 303V351C380 352.105 379.105 353 378 353H376V301Z"
          class="fill-[#E5E5E5] dark:fill-[#404040]"
        />
        <path
          d="M0 42C0 18.8041 18.804 0 42 0H336C359.196 0 378 18.804 378 42V788C378 811.196 359.196 830 336 830H42C18.804 830 0 811.196 0 788V42Z"
          class="fill-[#E5E5E5] dark:fill-[#404040]"
        />
        <path
          d="M2 43C2 22.0132 19.0132 5 40 5H338C358.987 5 376 22.0132 376 43V787C376 807.987 358.987 825 338 825H40C19.0132 825 2 807.987 2 787V43Z"
          class="fill-white dark:fill-[#262626]"
        />
        <rect
          x="9"
          y="14"
          width="360"
          height="800"
          rx="33"
          ry="25"
          class="fill-[#E5E5E5] dark:fill-[#404040]"
        />
      </svg>

      @if (src()) {
        <img
          [src]="src()"
          [alt]="alt()"
          width="400"
          height="889"
          loading="lazy"
          decoding="async"
          class="absolute object-cover"
          style="left: 2.37%; top: 1.69%; width: 94.74%; height: 96.39%; border-radius: 9.17% / 3.13%;"
        />
      }

      @if (videoSrc()) {
        <video
          class="absolute object-cover"
          style="left: 2.37%; top: 1.69%; width: 94.74%; height: 96.39%; border-radius: 9.17% / 3.13%;"
          [src]="videoSrc()"
          autoplay
          loop
          muted
          playsinline
        ></video>
      }

      <svg
        viewBox="0 0 380 830"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="pointer-events-none absolute inset-0 size-full"
        aria-hidden="true"
      >
        <circle cx="189" cy="28" r="9" class="fill-white dark:fill-[#262626]" />
        <circle cx="189" cy="28" r="4" class="fill-[#E5E5E5] dark:fill-[#404040]" />
      </svg>
    </div>
  `,
  styles: [`
    :host {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
    }
  `],
})
export class AndroidMockupComponent {
  readonly src = input<string>();
  readonly alt = input<string>('');
  readonly videoSrc = input<string>();
  readonly width = input<number>(380);
  readonly height = input<number>(830);
}
