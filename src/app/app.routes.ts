import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
    data: {
      seo: {
        title: 'Dolarify — Calculadora BCV, USDT, Pago Móvil y Widgets',
        description:
          'Consulta el Dólar BCV, Euro y USDT en Venezuela. Calcula Bolívares, guarda perfiles de Pago Móvil y mira tus tasas en widgets. También en iPhone Duo, sin registro.',
        path: '/',
      },
    },
  },
  {
    path: 'download',
    loadComponent: () =>
      import('./pages/download/download.component').then((m) => m.DownloadComponent),
    data: {
      seo: {
        title: 'Descargar Dolarify — App gratis para iOS y Android',
        description:
          'Descarga Dolarify gratis en App Store o Google Play. Tasas BCV, USDT y calculadora de Pago Móvil sin registro para Venezuela.',
        path: '/download',
      },
    },
  },
  {
    path: 'privacy',
    loadComponent: () =>
      import('./pages/privacy/privacy.component').then((m) => m.PrivacyComponent),
    data: {
      seo: {
        title: 'Política de Privacidad — Dolarify',
        description:
          'Conoce cómo Dolarify protege tu privacidad: funcionamiento sin registro, almacenamiento local en tu dispositivo y fuentes de tasas.',
        path: '/privacy',
      },
    },
  },
  {
    path: 'terms',
    loadComponent: () =>
      import('./pages/terms/terms.component').then((m) => m.TermsComponent),
    data: {
      seo: {
        title: 'Términos de Servicio — Dolarify',
        description:
          'Términos de uso de Dolarify: herramienta informativa y referencial de tasas BCV y Binance P2P sin intermediación financiera.',
        path: '/terms',
      },
    },
  },
  {
    path: 'calculadora-pago-movil',
    loadComponent: () =>
      import('./pages/calculator/calculator.component').then((m) => m.CalculatorComponent),
    data: {
      seo: {
        title: 'Simulador de Pago Móvil Venezuela | Dolarify',
        description:
          'Calculadora de pago móvil gratis: convierte USD, EUR y USDT a Bolívares con la tasa BCV y Binance P2P del día, sin registro. Calcula tu pago en segundos.',
        path: '/calculadora-pago-movil',
      },
    },
  },
  { path: '**', redirectTo: '' },
];
