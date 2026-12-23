import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  CSP_NONCE,
  PLATFORM_ID,
  Service,
  effect,
  inject,
  signal,
} from '@angular/core';
import { BrowserStorage } from '@marketplace/core/storage/util';
import {
  Reading,
  readReading,
  readingToCss,
} from '@marketplace/core/theming/util';

const KEY = 'reading';
const ID = 'own-reading';

/**
 * How somebody reads best, on this device: a phone in the sun and a large
 * screen need something else. The server draws the usual page for everybody.
 */
@Service()
export class OwnReading {
  private readonly storage = inject(BrowserStorage);
  private readonly document = inject(DOCUMENT);
  private readonly nonce = inject(CSP_NONCE, { optional: true });
  private readonly reading = signal(readReading(this.storage.get(KEY)));

  readonly current = this.reading.asReadonly();

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    effect(() => this.apply(readingToCss(this.reading())));
  }

  change(changes: Partial<Reading>): void {
    this.reading.update((reading) => ({ ...reading, ...changes }));
    this.storage.set(KEY, this.reading());
  }

  reset(): void {
    this.storage.remove(KEY);
    this.reading.set(readReading(undefined));
  }

  private apply(css: string): void {
    const existing = this.document.getElementById(ID);
    if (!css) return existing?.remove();
    const element = existing ?? this.document.createElement('style');
    if (!existing) {
      element.id = ID;
      if (this.nonce) element.setAttribute('nonce', this.nonce);
      this.document.head.append(element);
    }
    element.textContent = css;
  }
}
