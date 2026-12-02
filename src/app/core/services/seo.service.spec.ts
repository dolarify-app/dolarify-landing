import '@angular/compiler';
import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { faqItems } from '../data/faq.data';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  let service: SeoService;
  let doc: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeoService);
    doc = TestBed.inject(DOCUMENT);
  });

  afterEach(() => {
    doc.querySelector('link[rel="canonical"]')?.remove();
    doc.getElementById('website-schema')?.remove();
    doc.getElementById('software-application-schema')?.remove();
    doc.getElementById('faq-schema')?.remove();
  });

  it('sets canonical, title, meta tags, and all three schemas on home route', () => {
    service.apply({
      title: 'Dolarify — Calculadora Dólar BCV, USDT y Pago Móvil',
      description: 'Descripción de prueba.',
      path: '/',
    });

    const canonical = doc.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe('https://dolarify.app/');
    expect(doc.title).toBe('Dolarify — Calculadora Dólar BCV, USDT y Pago Móvil');

    const ogUrl = doc.querySelector('meta[property="og:url"]');
    expect(ogUrl?.getAttribute('content')).toBe('https://dolarify.app/');

    const websiteSchema = JSON.parse(doc.getElementById('website-schema')?.textContent ?? '{}');
    const org = websiteSchema['@graph']?.find(
      (node: Record<string, unknown>) => node['@type'] === 'Organization',
    );
    expect(org?.url).toBe('https://lyonincode.com');
    expect(org?.sameAs).not.toContain('https://www.bcv.org.ve');
    expect(org?.sameAs).toContain('https://lyonincode.com');

    const softwareSchema = JSON.parse(
      doc.getElementById('software-application-schema')?.textContent ?? '{}',
    );
    expect(softwareSchema['@type']).toBe('SoftwareApplication');
    expect(softwareSchema.downloadUrl).toBe('https://dolarify.app/download');

    const faqSchema = JSON.parse(doc.getElementById('faq-schema')?.textContent ?? '{}');
    expect(faqSchema['@type']).toBe('FAQPage');
    expect(faqSchema.mainEntity).toHaveLength(faqItems.length);
  });

  it('updates canonical dynamically and removes FAQPage on /download', () => {
    service.apply({ title: 'Home', description: 'Home desc', path: '/' });
    expect(doc.getElementById('faq-schema')).not.toBeNull();

    service.apply({ title: 'Descargar', description: 'Descarga desc', path: '/download/' });

    const canonical = doc.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe('https://dolarify.app/download');
    expect(doc.getElementById('faq-schema')).toBeNull();
    expect(doc.getElementById('software-application-schema')).not.toBeNull();
    expect(doc.getElementById('website-schema')).not.toBeNull();
  });

  it('removes both SoftwareApplication and FAQPage schemas on legal routes', () => {
    service.apply({ title: 'Home', description: 'Home desc', path: '/' });
    service.apply({ title: 'Privacidad', description: 'Priv desc', path: '/privacy' });

    const canonical = doc.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe('https://dolarify.app/privacy');
    expect(doc.getElementById('faq-schema')).toBeNull();
    expect(doc.getElementById('software-application-schema')).toBeNull();
    expect(doc.getElementById('website-schema')).not.toBeNull();
  });
});
