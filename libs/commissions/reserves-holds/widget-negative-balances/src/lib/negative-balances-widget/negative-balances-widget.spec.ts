import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ReservesHoldsSeed,
  provideReservesHoldsFakes,
} from '@marketplace/commissions/reserves-holds/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { NegativeBalancesWidget } from '../negative-balances-widget/negative-balances-widget';

describe(NegativeBalancesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountNegativeBalances({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(sellerMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountNegativeBalances({ label: 'In a tab' });

    await screen.findAllByText(sellerMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Negative balances' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountNegativeBalances({
      seed: { sellers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No balance is below zero');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNegativeBalances({ seed: { sellers: [] } });

    const words = await screen.findByText('No balance is below zero');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNegativeBalances({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNegativeBalances();

    expect(
      (await screen.findAllByText(sellerMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountNegativeBalances({
    seed = { sellers: sellerMother.list(4, { status: 'blocked' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReservesHoldsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReservesHoldsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SellerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NegativeBalancesWidget);
    return repository;
  }
});
