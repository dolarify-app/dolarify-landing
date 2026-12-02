import '@angular/compiler';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { Injector, PLATFORM_ID, runInInjectionContext } from '@angular/core';
import { AnalyticsService } from './analytics.service';

const { logEventMock } = vi.hoisted(() => ({ logEventMock: vi.fn() }));

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn(() => ({ name: 'test' })),
  getApps: vi.fn(() => []),
  getApp: vi.fn(),
}));

vi.mock('firebase/analytics', () => ({
  getAnalytics: vi.fn(() => ({})),
  logEvent: logEventMock,
}));

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('AnalyticsService', () => {
  afterEach(() => logEventMock.mockClear());

  it('should send events to Firebase in the browser', async () => {
    const injector = Injector.create({ providers: [{ provide: PLATFORM_ID, useValue: 'browser' }] });

    runInInjectionContext(injector, () => {
      const service = new AnalyticsService();
      service.logEvent('download_click', { store: 'app_store', placement: 'hero' });
      service.pageView('https://dolarify.app/download', 'Descargar Dolarify');
    });

    await vi.waitFor(() => {
      expect(logEventMock).toHaveBeenCalledWith({}, 'download_click', {
        store: 'app_store',
        placement: 'hero',
      });
      expect(logEventMock).toHaveBeenCalledWith({}, 'page_view', {
        page_location: 'https://dolarify.app/download',
        page_title: 'Descargar Dolarify',
      });
    });
  });

  it('should never load Firebase on the server', async () => {
    const injector = Injector.create({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });

    runInInjectionContext(injector, () => {
      const service = new AnalyticsService();
      service.logEvent('download_click', { store: 'google_play', placement: 'hero' });
    });

    await tick();
    expect(logEventMock).not.toHaveBeenCalled();
  });
});
