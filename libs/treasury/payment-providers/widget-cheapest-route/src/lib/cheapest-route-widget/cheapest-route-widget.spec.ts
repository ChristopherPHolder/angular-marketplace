import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import {
  PaymentProvidersSeed,
  providePaymentProvidersFakes,
} from '@marketplace/treasury/payment-providers/testing';
import { CheapestRouteWidget } from '../cheapest-route-widget/cheapest-route-widget';

describe(CheapestRouteWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCheapestRoute({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(rateCardMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountCheapestRoute({ label: 'In a tab' });

    await screen.findAllByText(rateCardMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Cheapest routes' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCheapestRoute({
      seed: { rateCards: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No route is priced');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCheapestRoute({ seed: { rateCards: [] } });

    const words = await screen.findByText('No route is priced');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCheapestRoute({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCheapestRoute();

    expect(
      (await screen.findAllByText(rateCardMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCheapestRoute({
    seed = {
      rateCards: rateCardMother.list(4, {
        status: 'active',
        base: { amount: 700, currency: 'EUR' },
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PaymentProvidersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePaymentProvidersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RateCardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CheapestRouteWidget);
    return repository;
  }
});
