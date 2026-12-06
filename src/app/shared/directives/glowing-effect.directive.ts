import {
  Directive,
  ElementRef,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Recreates Aceternity's Glowing Effect: a conic border glow that follows the
 * pointer. The heavy lifting lives in `.glow-card` inside `src/styles.css`.
 */
@Directive({
  selector: '[appGlowingEffect]',
  host: {
    class: 'glow-card',
  },
})
export class GlowingEffectDirective implements OnInit, OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);

  private frame = 0;
  private pointer = { x: 0, y: 0 };
  private listening = false;

  private readonly onPointerMove = (event: PointerEvent): void => {
    this.pointer = { x: event.clientX, y: event.clientY };
    this.schedule();
  };

  private readonly onScroll = (): void => this.schedule();

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const host = this.element.nativeElement;
    host.style.setProperty('--glow-start', '0');
    host.style.setProperty('--glow-active', '0');

    this.zone.runOutsideAngular(() => {
      document.body.addEventListener('pointermove', this.onPointerMove, { passive: true });
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
      this.listening = true;
    });
  }

  ngOnDestroy(): void {
    if (!this.listening) return;
    document.body.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    if (this.frame) cancelAnimationFrame(this.frame);
  }

  private schedule(): void {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.update();
    });
  }

  private update(): void {
    const host = this.element.nativeElement;
    const { left, top, width, height } = host.getBoundingClientRect();
    if (!width || !height) return;

    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distance = Math.hypot(this.pointer.x - centerX, this.pointer.y - centerY);
    const inactiveRadius = 0.5 * Math.min(width, height) * 0.55;

    if (distance < inactiveRadius) {
      host.style.setProperty('--glow-active', '0');
      return;
    }

    const proximity = 80;
    const isActive =
      this.pointer.x > left - proximity &&
      this.pointer.x < left + width + proximity &&
      this.pointer.y > top - proximity &&
      this.pointer.y < top + height + proximity;

    host.style.setProperty('--glow-active', isActive ? '1' : '0');
    if (!isActive) return;

    const angle =
      (180 * Math.atan2(this.pointer.y - centerY, this.pointer.x - centerX)) / Math.PI + 90;
    host.style.setProperty('--glow-start', String(angle));
  }
}
