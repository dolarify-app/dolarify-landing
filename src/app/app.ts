import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  afterNextRender,
  inject,
} from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { SmoothScrollService } from './core/services/smooth-scroll.service';
import { AnalyticsService } from './core/services/analytics.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      href="#main"
      class="bg-purple sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:text-sm focus:text-white"
    >
      Saltar al contenido principal
    </a>
    <app-navbar />
    <main id="main" class="min-h-dvh pt-24">
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: [],
})
export class App {
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly router = inject(Router);
  private readonly analytics = inject(AnalyticsService);
  private readonly doc = inject(DOCUMENT);

  constructor() {
    afterNextRender(() => {
      this.smoothScroll.init();
    });

    let initialNavigation = true;
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        // Firebase reports the first page view itself when analytics initializes.
        if (initialNavigation) {
          initialNavigation = false;
          return;
        }
        this.analytics.pageView(this.doc.location.origin + event.urlAfterRedirects, this.doc.title);
      });
  }
}

