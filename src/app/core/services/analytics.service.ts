import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type { Analytics } from 'firebase/analytics';

type AnalyticsModule = typeof import('firebase/analytics');
type EventParams = Record<string, string | number | boolean>;

// Firebase web config is public by design; it only identifies the project in the client.
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBf6CyvWRdmy6OBIcy4YtOS8kzmvjizC8k',
  authDomain: 'dolarify-ve.firebaseapp.com',
  projectId: 'dolarify-ve',
  storageBucket: 'dolarify-ve.firebasestorage.app',
  messagingSenderId: '913135999586',
  appId: '1:913135999586:web:eea64b32ed40ffce888f3b',
  measurementId: 'G-N9XFLN4EV9',
};

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly ready: Promise<{ mod: AnalyticsModule; analytics: Analytics } | null>;

  constructor() {
    // SSR has no window/indexedDB, so Firebase is only loaded in the browser.
    this.ready = isPlatformBrowser(inject(PLATFORM_ID)) ? this.init() : Promise.resolve(null);
  }

  logEvent(name: string, params?: EventParams): void {
    void this.ready
      .then((refs) => refs?.mod.logEvent(refs.analytics, name, params))
      .catch(() => undefined); // analytics must never break the page
  }

  pageView(url: string, title: string): void {
    this.logEvent('page_view', { page_location: url, page_title: title });
  }

  private async init() {
    const [{ getApp, getApps, initializeApp }, mod] = await Promise.all([
      import('firebase/app'),
      import('firebase/analytics'),
    ]);
    const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG);
    return { mod, analytics: mod.getAnalytics(app) };
  }
}
