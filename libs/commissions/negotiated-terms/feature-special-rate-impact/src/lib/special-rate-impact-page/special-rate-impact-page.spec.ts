import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  NegotiatedTermsSeed,
  provideNegotiatedTermsFakes,
} from '@marketplace/commissions/negotiated-terms/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { contractTitle } from '@marketplace/entities/contract/model';
import {
  ContractRepositoryFake,
  contractMother,
} from '@marketplace/entities/contract/testing';
import { Seller } from '@marketplace/entities/seller/model';
import { SpecialRateImpactPage } from '../special-rate-impact-page/special-rate-impact-page';

describe(SpecialRateImpactPage, () => {
  it('shows the newest', async () => {
    openPage({ contracts: [contractMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          contractTitle(contractMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ contracts: contractMother.list(3, { status: 'draft' }) });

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
    openPage({ contracts: [] });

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
      (await screen.findAllByText(contractTitle(contractMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Seller agreements/ })
      ).getAttribute('href'),
    ).toBe('/wheels/commissions/negotiated-terms');
  });

  function openPage(seed: NegotiatedTermsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideNegotiatedTermsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ContractRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SpecialRateImpactPage);
    return fake;
  }
});
