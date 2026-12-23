import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { claimTitle } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import {
  ChargebacksSeed,
  provideChargebacksFakes,
} from '@marketplace/treasury/chargebacks/testing';
import { ChargebackRatioPage } from '../chargeback-ratio-page/chargeback-ratio-page';

describe(ChargebackRatioPage, () => {
  it('shows the newest', async () => {
    openPage({ claims: [claimMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          claimTitle(claimMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ claims: claimMother.list(3, { status: 'open' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Open')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ claims: [] });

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
      (await screen.findAllByText(claimTitle(claimMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Chargebacks/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/treasury/chargebacks');
  });

  function openPage(seed: ChargebacksSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideChargebacksFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ClaimRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ChargebackRatioPage);
    return fake;
  }
});
