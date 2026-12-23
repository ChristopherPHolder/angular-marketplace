import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  SellerCreditSeed,
  provideSellerCreditFakes,
} from '@marketplace/earnings/seller-credit/testing';
import { payoutTitle } from '@marketplace/entities/payout/model';
import {
  PayoutRepositoryFake,
  payoutMother,
} from '@marketplace/entities/payout/testing';
import { SellerCreditPage } from '../seller-credit-page/seller-credit-page';

describe(SellerCreditPage, () => {
  it('shows the newest', async () => {
    openPage({ payouts: [payoutMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          payoutTitle(payoutMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ payouts: payoutMother.list(3, { status: 'scheduled' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Planned')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ payouts: [] });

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
      (await screen.findAllByText(payoutTitle(payoutMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Credit application/ })
      ).getAttribute('href'),
    ).toBe('/wheels/earnings/seller-credit/credit-application');
  });

  function openPage(seed: SellerCreditSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSellerCreditFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PayoutRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SellerCreditPage);
    return fake;
  }
});
