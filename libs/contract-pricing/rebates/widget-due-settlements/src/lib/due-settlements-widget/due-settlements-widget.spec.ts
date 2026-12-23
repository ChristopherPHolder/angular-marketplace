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
import { DueSettlementsWidget } from '../due-settlements-widget/due-settlements-widget';

describe(DueSettlementsWidget, () => {
  it('counts down to the next one', async () => {
    mountDueSettlements();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountDueSettlements({
      seed: { payouts: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No settlement is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountDueSettlements({
      seed: { payouts: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No settlement is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDueSettlements({ seed: { payouts: [] } });

    const words = await screen.findByText('No settlement is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDueSettlements({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDueSettlements({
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
    TestBed.createComponent(DueSettlementsWidget);
    return repository;
  }
});
