import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  CSP_NONCE,
  PLATFORM_ID,
  Service,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { PersonalStore } from '@marketplace/core/configuration/util';
import { BrowserStorage } from '@marketplace/core/storage/util';
import {
  Reading,
  readReading,
  readingToCss,
} from '@marketplace/core/theming/util';

const KEY = 'reading';
const ID = 'own-reading';

/**
 * How somebody reads best. Text size and contrast are of this device: a phone
 * in the sun and a large screen need something else. How close things stand
 * follows the person, and a group can set any of it to start with. The server
 * draws the usual page for everybody.
 */
@Service()
export class OwnReading {
  private readonly storage = inject(BrowserStorage);
  private readonly personal = inject(PersonalStore);
  private readonly document = inject(DOCUMENT);
  private readonly nonce = inject(CSP_NONCE, { optional: true });
  private readonly kept = signal<Partial<Reading>>(
    this.storage.get<Partial<Reading>>(KEY) ?? {},
  );

  readonly current = computed(() =>
    readReading({
      ...this.personal.read('display').values,
      ...this.kept(),
    }),
  );

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    effect(() => this.apply(readingToCss(this.current())));
  }

  change({ density, ...device }: Partial<Reading>): void {
    if (density) {
      const own = this.personal.layers().person['display'];
      this.personal.choose('display', { ...own, density });
    }
    if (!Object.keys(device).length) return;
    this.kept.update((kept) => ({ ...kept, ...device }));
    this.storage.set(KEY, this.kept());
  }

  reset(): void {
    this.storage.remove(KEY);
    this.kept.set({});
    if (this.personal.layers().person['display']) {
      this.personal.choose('display', undefined);
    }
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
