import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { faqItems } from '../data/faq.data';

export interface SeoMeta {
  title: string;
  description: string;
  path?: string;
  imagePath?: string;
}

const SITE_URL = 'https://dolarify.app';
const SITE_NAME = 'Dolarify';
const ORG_URL = 'https://lyonincode.com';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly doc = inject(DOCUMENT);

  apply(seo: SeoMeta): void {
    const normalizedPath = this.normalizePath(seo.path);
    const url = `${SITE_URL}${normalizedPath}`;
    const image = `${SITE_URL}${seo.imagePath ?? '/og-image.png'}`;

    this.title.setTitle(seo.title);
    this.setCanonical(url);
    this.updateName('description', seo.description);
    this.updateProperty('og:title', seo.title);
    this.updateProperty('og:description', seo.description);
    this.updateProperty('og:url', url);
    this.updateProperty('og:image', image);
    this.updateProperty('og:site_name', SITE_NAME);
    this.updateProperty('og:locale', 'es_VE');
    this.updateName('twitter:card', 'summary_large_image');
    this.updateName('twitter:title', seo.title);
    this.updateName('twitter:description', seo.description);
    this.updateName('twitter:image', image);
    this.updateProperty('og:image:width', '1200');
    this.updateProperty('og:image:height', '630');

    this.injectSiteSchemas(normalizedPath);
  }

  setJsonLd(id: string, schema: Record<string, unknown>): void {
    let script = this.doc.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = this.doc.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      const head = this.doc.head || this.doc.getElementsByTagName('head')[0];
      head?.appendChild(script);
    }
    script.textContent = JSON.stringify(schema, null, 2);
  }

  removeJsonLd(id: string): void {
    this.doc.getElementById(id)?.remove();
  }

  private normalizePath(path?: string): string {
    if (!path || path === '/') return '/';
    return `/${path.replace(/^\/+|\/+$/g, '')}`;
  }

  private setCanonical(url: string): void {
    let link = this.doc.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      const head = this.doc.head || this.doc.getElementsByTagName('head')[0];
      head?.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private injectSiteSchemas(path: string): void {
    this.setJsonLd('website-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          inLanguage: 'es-VE',
          description:
            'Consulta el Dólar BCV, Euro y USDT en Venezuela. Calcula Bolívares al instante y arma tu Pago Móvil desde WhatsApp gratis, sin registro.',
          publisher: {
            '@id': `${SITE_URL}/#organization`,
          },
        },
        {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: 'Lyon Incode',
          url: ORG_URL,
          logo: `${SITE_URL}/brand/logo-sin-fondo.png`,
          sameAs: [
            ORG_URL,
            'https://github.com/dolarify-app',
            'https://github.com/lyonproducer',
            'https://www.linkedin.com/in/lyonproducertv/',
            'https://www.instagram.com/lyonincode/',
          ],
        },
      ],
    });

    if (path === '/' || path === '/download') {
      this.setJsonLd('software-application-schema', {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: SITE_NAME,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'iOS, Android',
        inLanguage: 'es-VE',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        url: `${SITE_URL}/`,
        downloadUrl: `${SITE_URL}/download`,
        installUrl: [
          'https://apps.apple.com/ve/app/dolarify-d%C3%B3lar-en-venezuela/id6763238329',
          'https://play.google.com/store/apps/details?id=ve.lyonincode.dolarify',
        ],
        author: {
          '@id': `${SITE_URL}/#organization`,
        },
      });
    } else {
      this.removeJsonLd('software-application-schema');
    }

    if (path === '/') {
      this.setJsonLd('faq-schema', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    } else {
      this.removeJsonLd('faq-schema');
    }
  }

  private updateName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private updateProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }
}
