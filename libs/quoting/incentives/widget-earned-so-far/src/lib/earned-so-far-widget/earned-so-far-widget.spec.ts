import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PayoutRepositoryFake,
  payoutMother,
} from '@marketplace/entities/payout/testing';
import {
  IncentivesSeed,
  provideIncentivesFakes,
} from '@marketplace/quoting/incentives/testing';
import { EarnedSoFarWidget } from '../earned-so-far-widget/earned-so-far-widget';

describe(EarnedSoFarWidget, () => {
  it('adds up what counts', async () => {
    mountEarnedSoFar();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('28');
  });

  it('disappears when there is nothing to show', async () => {
    mountEarnedSoFar({ seed: { payouts: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No commission yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountEarnedSoFar({ seed: { payouts: [] } });

    const words = await screen.findByText('No commission yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountEarnedSoFar({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountEarnedSoFar({
    seed = {
      payouts: payoutMother.list(4, {
        status: 'paid',
        amount: { amount: 7, currency: 'EUR' },
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: IncentivesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideIncentivesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PayoutRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(EarnedSoFarWidget);
    return repository;
  }
});
