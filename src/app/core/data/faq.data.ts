export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: '¿De dónde vienen las tasas?',
    answer:
      'Las tasas se extraen en tiempo real del Banco Central de Venezuela (BCV) y Binance P2P. No somos responsables por errores en la publicación de las tasas. Recomendamos verificar en las fuentes oficiales.',
  },
  {
    question: '¿Es gratis?',
    answer:
      'Sí, Dolarify es totalmente gratis. La app se mantiene con anuncios banner no intrusivos, sin suscripción ni compras dentro de la app.',
  },
  {
    question: '¿Necesito crear una cuenta?',
    answer:
      'No. Dolarify funciona sin registro. Todo se guarda localmente en tu dispositivo.',
  },
  {
    question: '¿Funciona sin internet?',
    answer:
      'Puedes consultar tasas guardadas y presupuestos sin conexión, pero para actualizar las tasas en tiempo real necesitas internet.',
  },
  {
    question: '¿Mis datos están seguros?',
    answer:
      'Sí. Dolarify no recolecta datos personales. Tus presupuestos, cotizaciones y configuraciones se almacenan únicamente en tu dispositivo.',
  },
  {
    question: '¿Dolarify realiza transferencias bancarias o pagos directos?',
    answer:
      'No. Dolarify funciona como un preparador local inteligente: procesa los datos desordenados del portapapeles, calcula el monto en Bolívares y genera el bloque listo para que lo pegues en la app de tu banco. No solicita claves ni tiene acceso a tus fondos.',
  },
  {
    question: '¿Qué son los perfiles de pago?',
    answer:
      'Son datos de Pago Móvil que guardas en tu dispositivo (nombre, banco, teléfono y cédula) para reutilizarlos sin volver a escribirlos. Puedes crear perfiles personales o de tus comercios frecuentes y compartir el monto listo para pagar. Todo se almacena localmente.',
  },
  {
    question: '¿Dolarify tiene widgets?',
    answer:
      'Sí. En iOS puedes ver el BCV, el Euro, el USDT, la brecha BCV vs. USDT y convertir con tus presets desde la pantalla de inicio o de bloqueo. En Android hay widgets de tasas BCV, USDT, todas las tasas y brecha. Se actualizan solos, muestran la hora de la última actualización y conservan las tasas sin conexión.',
  },
  {
    question: '¿Dolarify funciona en iPhone Duo?',
    answer:
      'Sí. Dolarify es la primera aplicación del dólar en Venezuela compatible con iPhone Duo: adapta la interfaz a la pantalla exterior, la pantalla interior y el modo horizontal para que consultes tasas, presupuestos y Pago Móvil con más espacio.',
  },
  {
    question: '¿Planean agregar más monedas?',
    answer:
      'Sí. Estamos trabajando para incluir nuevas monedas y tasas personalizables. Puedes sugerir monedas desde la sección de Ajustes dentro de la app.',
  },
  {
    question: '¿Hay versión web?',
    answer:
      'Por ahora Dolarify es solo móvil (iOS y Android). Esta web es la página oficial para conocer la app y descargarla.',
  },
  {
    question: '¿Cómo contacto soporte?',
    answer:
      'Escríbenos a soporte@dolarify.app y te responderemos lo antes posible.',
  },
];
