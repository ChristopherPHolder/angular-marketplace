import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { Consent } from '@marketplace/core/consent/util';
import { BrowserConsent } from './browser-consent';

/** Asks once per browser and market, and remembers the answer there. */
export function provideConsent(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BrowserConsent,
    { provide: Consent, useExisting: BrowserConsent },
  ]);
}
