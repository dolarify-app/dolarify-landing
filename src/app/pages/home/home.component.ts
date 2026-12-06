import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroComponent } from './sections/hero/hero.component';
import { LiveRatesComponent } from './sections/live-rates/live-rates.component';
import { PagoMovilComponent } from './sections/pago-movil/pago-movil.component';
import { WidgetsComponent } from './sections/widgets/widgets.component';
import { FeaturesBentoComponent } from './sections/features-bento/features-bento.component';
import { HowItWorksComponent } from './sections/how-it-works/how-it-works.component';
import { ShowcaseComponent } from './sections/showcase/showcase.component';
import { IphoneDuoComponent } from './sections/iphone-duo/iphone-duo.component';
import { ThemeCompareComponent } from './sections/theme-compare/theme-compare.component';
import { ReviewsComponent } from './sections/reviews/reviews.component';
import { FaqComponent } from './sections/faq/faq.component';
import { CtaFinalComponent } from './sections/cta-final/cta-final.component';

@Component({
  selector: 'app-home',
  imports: [
    HeroComponent,
    LiveRatesComponent,
    PagoMovilComponent,
    WidgetsComponent,
    FeaturesBentoComponent,
    HowItWorksComponent,
    ShowcaseComponent,
    IphoneDuoComponent,
    ThemeCompareComponent,
    ReviewsComponent,
    FaqComponent,
    CtaFinalComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-live-rates />
    <app-pago-movil />
    <app-widgets />
    <app-features-bento />
    <app-how-it-works />
    <app-showcase />
    <app-iphone-duo />
    <app-theme-compare />
    <app-reviews />
    <app-faq />
    <app-cta-final />
  `,
  styles: [],
})
export class HomeComponent {}
