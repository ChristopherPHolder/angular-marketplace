import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PayoutsSeed,
  providePayoutsFakes,
} from '@marketplace/earnings/payouts/testing';
import { payoutTitle } from '@marketplace/entities/payout/model';
import {
  PayoutRepositoryFake,
  payoutMother,
} from '@marketplace/entities/payout/testing';
import { NextPayoutWidget } from '../next-payout-widget/next-payout-widget';

const payout = payoutMother.build({ id: 'demo:1', status: 'scheduled' });

describe(NextPayoutWidget, () => {
  it('says how far it is', async () => {
    mountNextPayout();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('Planned');
  });

  it('says what happens next', async () => {
    mountNextPayout();

    expect(
      await screen.findByText('It goes out on the planned day.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountNextPayout({ seed: { payouts: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No payout is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextPayout({ seed: { payouts: [] } });

    const words = await screen.findByText('No payout is planned');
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

  it('says what matters', async () => {
    mountNextPayout();

    expect(
      (await screen.findAllByText(payoutTitle(payout))).length,
    ).toBeGreaterThan(0);
  });

  function mountNextPayout({
    seed = { payouts: [payout] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PayoutsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePayoutsFakes(seed),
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
