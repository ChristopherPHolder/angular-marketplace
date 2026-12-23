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
import { OpenDisputesWidget } from '../open-disputes-widget/open-disputes-widget';

describe(OpenDisputesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOpenDisputes({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(payoutMother.list(4).map((one) => one.reference)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOpenDisputes({ label: 'In a tab' });

    await screen.findAllByText(payoutMother.list(1)[0].reference);
    expect(screen.queryByRole('heading', { name: 'Held payments' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOpenDisputes({
      seed: { payouts: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is disputed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOpenDisputes({ seed: { payouts: [] } });

    const words = await screen.findByText('Nothing is disputed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOpenDisputes({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOpenDisputes();

    expect(
      (await screen.findAllByText(payoutMother.list(1)[0].reference)).length,
    ).toBeGreaterThan(0);
  });

  function mountOpenDisputes({
    seed = {
      payouts: payoutMother.list(4, {
        status: 'held',
        createdAt: '2026-03-02T10:00:00Z',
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
    TestBed.createComponent(OpenDisputesWidget);
    return repository;
  }
});
