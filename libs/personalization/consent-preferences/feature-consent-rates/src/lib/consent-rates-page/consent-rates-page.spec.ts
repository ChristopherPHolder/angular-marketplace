import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { policyTitle } from '@marketplace/entities/policy/model';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import {
  ConsentPreferencesSeed,
  provideConsentPreferencesFakes,
} from '@marketplace/personalization/consent-preferences/testing';
import { ConsentRatesPage } from '../consent-rates-page/consent-rates-page';

describe(ConsentRatesPage, () => {
  it('shows the newest', async () => {
    openPage({ policies: [policyMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          policyTitle(policyMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ policies: policyMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ policies: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(policyTitle(policyMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Consent records/ })
      ).getAttribute('href'),
    ).toBe('/wheels/personalization/consent-preferences');
  });

  function openPage(seed: ConsentPreferencesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideConsentPreferencesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PolicyRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ConsentRatesPage);
    return fake;
  }
});
