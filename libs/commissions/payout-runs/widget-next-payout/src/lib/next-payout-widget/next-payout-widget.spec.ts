import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PayoutRunsSeed,
  providePayoutRunsFakes,
} from '@marketplace/commissions/payout-runs/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PayoutRepositoryFake,
  payoutMother,
} from '@marketplace/entities/payout/testing';
import { NextPayoutWidget } from '../next-payout-widget/next-payout-widget';

describe(NextPayoutWidget, () => {
  it('counts down to the next one', async () => {
    mountNextPayout();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextPayout({ seed: { payouts: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No payout is scheduled')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountNextPayout({ seed: { payouts: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No payout is scheduled');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextPayout({ seed: { payouts: [] } });

    const words = await screen.findByText('No payout is scheduled');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextPayout({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextPayout({
    seed = {
      payouts: [
        payoutMother.build({
          id: 'demo:1',
          status: 'scheduled',
          arrivesAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PayoutRunsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePayoutRunsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PayoutRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextPayoutWidget);
    return repository;
  }
});
