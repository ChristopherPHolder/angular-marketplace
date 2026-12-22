import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  PLATFORM_ID,
  Service,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  Consent,
  ConsentAnswer,
  Purpose,
  isPurposeAllowed,
} from '@marketplace/core/consent/util';
import { BrowserStorage } from '@marketplace/core/storage/util';

const USUAL: readonly Purpose[] = ['measuring', 'suggestions'];

/** Keeps the answer in the browser it was given in, for each market. */
@Service({ autoProvided: false })
export class BrowserConsent extends Consent {
  private readonly storage = inject(BrowserStorage);
  private readonly market = inject(MarketStore);
  /** Goes up with every answer: storage doesn't tell when it changes. */
  private readonly answers = signal(0);
  /** The first drawing has to be what the server drew. */
  private readonly isShown = signal(false);
  private readonly rules = computed(() => {
    const { market, consent = {} } = this.market.configuration();
    const { purposes = USUAL, before = 'nothing', version = 1 } = consent;
    return { key: `consent/${market}`, purposes, before, version };
  });

  readonly browserRefuses = asksForPrivacy(inject(DOCUMENT).defaultView);
  readonly purposes = computed(() => this.rules().purposes);
  readonly answer = computed((): ConsentAnswer | undefined => {
    this.answers();
    const { key, version } = this.rules();
    const answer = this.storage.get<ConsentAnswer>(key);
    return answer?.version === version ? answer : undefined;
  });
  readonly isOpen = computed(
    () =>
      this.isShown() &&
      this.purposes().length > 0 &&
      !this.browserRefuses &&
      !this.answer(),
  );

  constructor() {
    super();
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    afterNextRender(() => this.isShown.set(true));
  }

  isAllowed(purpose: Purpose): boolean {
    return isPurposeAllowed(purpose, {
      ...this.rules(),
      answer: this.answer(),
      browserRefuses: this.browserRefuses,
    });
  }

  choose(allowed: readonly Purpose[]): void {
    const { key, version } = this.rules();
    const answer: ConsentAnswer = {
      allowed,
      at: new Date().toISOString(),
      version,
    };
    this.storage.set(key, answer);
    this.answers.update((count) => count + 1);
  }
}

/** Global Privacy Control, a setting of the browser. */
function asksForPrivacy(window: Window | null): boolean {
  const navigator = window?.navigator as
    | (Navigator & { readonly globalPrivacyControl?: boolean })
    | undefined;
  return navigator?.globalPrivacyControl === true;
}
