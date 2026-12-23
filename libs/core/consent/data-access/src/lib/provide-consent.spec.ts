import { ApplicationRef, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ConsentRules } from '@marketplace/core/configuration/util';
import { Consent } from '@marketplace/core/consent/util';
import { BrowserStorage, MemoryStorage } from '@marketplace/core/storage/util';
import { provideConsent } from './provide-consent';

describe(provideConsent, () => {
  it('asks until somebody answers', () => {
    const consent = createConsent();
    expect(consent.isOpen()).toBe(true);
    expect(consent.isAllowed('measuring')).toBe(false);

    consent.choose(['measuring']);

    expect(consent.isOpen()).toBe(false);
    expect(consent.isAllowed('measuring')).toBe(true);
    expect(consent.isAllowed('suggestions')).toBe(false);
  });

  it('asks again when the question changed', () => {
    const storage = new MemoryStorage();
    createConsent({ version: 1 }, { storage }).choose([]);
    TestBed.resetTestingModule();

    expect(createConsent({ version: 1 }, { storage }).isOpen()).toBe(false);
    TestBed.resetTestingModule();

    expect(createConsent({ version: 2 }, { storage }).isOpen()).toBe(true);
  });

  it('takes the browser’s word for it', () => {
    vi.stubGlobal(
      'navigator',
      Object.assign(Object.create(navigator), { globalPrivacyControl: true }),
    );
    onTestFinished(() => {
      vi.unstubAllGlobals();
    });
    const consent = createConsent({ before: 'everything' });

    expect(consent.browserRefuses).toBe(true);
    expect(consent.isOpen()).toBe(false);
    expect(consent.isAllowed('measuring')).toBe(false);
  });

  it('asks nobody on the server', () => {
    const consent = createConsent({}, { platform: 'server' });

    expect(consent.isOpen()).toBe(false);
  });

  it('has nothing to ask in a market that only does what is needed', () => {
    expect(createConsent({ purposes: [] }).isOpen()).toBe(false);
  });

  function createConsent(
    rules?: ConsentRules,
    { storage = new MemoryStorage(), platform = 'browser' } = {},
  ): Consent {
    TestBed.configureTestingModule({
      providers: [
        provideConsent(),
        provideMarket({ consent: rules }),
        { provide: BrowserStorage, useValue: storage },
        { provide: PLATFORM_ID, useValue: platform },
      ],
    });
    const consent = TestBed.inject(Consent);
    TestBed.inject(ApplicationRef).tick();
    return consent;
  }
});
