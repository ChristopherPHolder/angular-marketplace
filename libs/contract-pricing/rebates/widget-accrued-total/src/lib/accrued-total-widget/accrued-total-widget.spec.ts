import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  RebatesSeed,
  provideRebatesFakes,
} from '@marketplace/contract-pricing/rebates/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PayoutRepositoryFake,
  payoutMother,
} from '@marketplace/entities/payout/testing';
import { AccruedTotalWidget } from '../accrued-total-widget/accrued-total-widget';

describe(AccruedTotalWidget, () => {
  it('names the groups and what they come to', async () => {
    mountAccruedTotal();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountAccruedTotal({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountAccruedTotal({
      seed: { payouts: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No rebate was paid yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAccruedTotal({ seed: { payouts: [] } });

    const words = await screen.findByText('No rebate was paid yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAccruedTotal({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountAccruedTotal({
    seed = { payouts: payoutMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RebatesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRebatesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PayoutRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AccruedTotalWidget);
    return repository;
  }
});
