export interface IosShowcaseSlide {
  image: string;
  title: string;
  caption: string;
  version?: string;
}

export const iosShowcase: IosShowcaseSlide[] = [
  {
    image: 'screenshots/ios/calculadora.webp',
    title: 'Calculadora multi-moneda',
    caption: 'Convierte entre VES, USD, EUR y USDT en tiempo real.',
  },
  {
    image: 'screenshots/ios/presupuesto.webp',
    title: 'Presupuestos multi-concepto',
    caption: 'Varios items, varias monedas, un solo total.',
  },
  {
    image: 'screenshots/ios/pago-movil.webp',
    title: 'Pago Móvil con perfiles',
    caption: 'Guarda tus datos y los de tus comercios; comparte el monto listo.',
  },
  {
    image: 'screenshots/ios/marcadores.webp',
    title: 'Tus marcadores siempre a mano',
    caption: 'Guarda cotizaciones, presupuestos y pagos para después.',
  },
  {
    image: 'screenshots/ios/widgets-bloqueo.webp',
    title: 'Widgets en pantalla bloqueada',
    caption: 'Consulta BCV y USDT sin desbloquear tu iPhone.',
  },
  {
    image: 'screenshots/ios/tasas-brecha.webp',
    title: 'Tasas y brecha en vivo',
    caption: 'BCV, Euro, USDT y brecha cambiaria en una sola vista.',
  },
  {
    image: 'screenshots/ios/tendencia.webp',
    title: 'Compara con el tiempo',
    caption: 'Mira cómo han cambiado las tasas desde que guardaste.',
  },
  {
    image: 'screenshots/ios/ajustes.webp',
    title: 'Personaliza tu app',
    caption: 'Modo oscuro, orden de tabs y fuentes oficiales.',
  },
];

export interface AndroidShowcaseSlide {
  image: string;
  title: string;
}

export const androidShowcase: AndroidShowcaseSlide[] = [
  { image: 'screenshots/android/calculadora.webp', title: 'Tu calculadora favorita' },
  { image: 'screenshots/android/presupuesto.webp', title: 'Saca presupuestos' },
  { image: 'screenshots/android/pago-movil.webp', title: 'Pago Móvil con perfiles' },
  { image: 'screenshots/android/marcadores.webp', title: 'Guarda tus cálculos' },
  { image: 'screenshots/android/widgets.webp', title: 'Widgets en tu pantalla' },
  { image: 'screenshots/android/tasas-brecha.webp', title: 'Tasas y brecha' },
  { image: 'screenshots/android/tendencia.webp', title: 'Sigue la tendencia' },
  { image: 'screenshots/android/ajustes.webp', title: 'Personaliza tu app' },
];
