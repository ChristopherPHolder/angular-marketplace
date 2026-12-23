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
  RateCardsSeed,
  provideRateCardsFakes,
} from '@marketplace/shipping-desk/rate-cards/testing';
import { CheapestLaneWidget } from '../cheapest-lane-widget/cheapest-lane-widget';

describe(CheapestLaneWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCheapestLane({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(rateCardMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountCheapestLane({ label: 'In a tab' });

    await screen.findAllByText(rateCardMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Cheapest lanes' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCheapestLane({
      seed: { rateCards: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No rates yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCheapestLane({ seed: { rateCards: [] } });

    const words = await screen.findByText('No rates yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCheapestLane({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCheapestLane();

    expect(
      (await screen.findAllByText(rateCardMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCheapestLane({
    seed = {
      rateCards: rateCardMother.list(4, {
        status: 'active',
        base: { amount: 700, currency: 'EUR' },
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RateCardsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRateCardsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RateCardRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CheapestLaneWidget);
    return repository;
  }
});
