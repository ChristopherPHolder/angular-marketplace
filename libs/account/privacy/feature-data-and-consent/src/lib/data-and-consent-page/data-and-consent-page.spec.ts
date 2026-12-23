import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PrivacySeed,
  providePrivacyFakes,
} from '@marketplace/account/privacy/testing';
import { ConsentFake } from '@marketplace/core/consent/testing';
import { DataAndConsentPage } from './data-and-consent-page';

describe(DataAndConsentPage, () => {
  it('takes a decision, and takes it back', async () => {
    const consent = openPage();
    expect(await screen.findByText(/You haven’t decided yet/)).toBeInstanceOf(
      HTMLElement,
    );
    const measuring = screen.getByRole('switch', {
      name: 'Count what people use',
    });

    await userEvent.click(measuring);
    expect(consent.isAllowed('measuring')).toBe(true);
    expect(await screen.findByText(/You decided this on/)).toBeInstanceOf(
      HTMLElement,
    );

    await userEvent.click(measuring);
    expect(consent.isAllowed('measuring')).toBe(false);
  });

  it('respects a browser that says no', async () => {
    openPage({}, (consent) => consent.refuseInBrowser());

    expect(
      await screen.findByText(/Your browser asks us not to follow you/),
    ).toBeInstanceOf(HTMLElement);
  });

  it('is there for visitors too, and says what they have to sign in for', async () => {
    openPage({ isSignedIn: false });

    expect(
      await screen.findByRole('heading', {
        name: 'What we keep, and for how long',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText(/You have to sign in for these/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  function openPage(
    seed: PrivacySeed = {},
    arrange: (consent: ConsentFake) => void = () => undefined,
  ) {
    TestBed.configureTestingModule({ providers: [providePrivacyFakes(seed)] });
    const consent = TestBed.inject(ConsentFake);
    arrange(consent);
    TestBed.createComponent(DataAndConsentPage);
    return consent;
  }
});
