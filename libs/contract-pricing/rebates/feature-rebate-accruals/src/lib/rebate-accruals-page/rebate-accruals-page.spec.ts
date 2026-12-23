import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  RebatesSeed,
  provideRebatesFakes,
} from '@marketplace/contract-pricing/rebates/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { payoutTitle } from '@marketplace/entities/payout/model';
import {
  PayoutRepositoryFake,
  payoutMother,
} from '@marketplace/entities/payout/testing';
import { RebateAccrualsPage } from '../rebate-accruals-page/rebate-accruals-page';

describe(RebateAccrualsPage, () => {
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
        await screen.findByRole('link', { name: /Rebate programs/ })
      ).getAttribute('href'),
    ).toBe('/wheels/contract-pricing/rebates');
  });

  function openPage(seed: RebatesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRebatesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PayoutRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RebateAccrualsPage);
    return fake;
  }
});
