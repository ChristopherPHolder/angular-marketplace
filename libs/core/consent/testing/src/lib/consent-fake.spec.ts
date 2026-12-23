import { TestBed } from '@angular/core/testing';
import { Consent } from '@marketplace/core/consent/util';
import { provideConsentFake } from './consent-fake';

describe(provideConsentFake, () => {
  it('starts without an answer', () => {
    TestBed.configureTestingModule({ providers: [provideConsentFake()] });
    const consent = TestBed.inject(Consent);
    expect(consent.isOpen()).toBe(true);

    consent.choose(['measuring']);

    expect(consent.isOpen()).toBe(false);
    expect(consent.isAllowed('measuring')).toBe(true);
  });
});
