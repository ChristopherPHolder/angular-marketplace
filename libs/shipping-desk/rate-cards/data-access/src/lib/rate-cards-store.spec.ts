import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCarrierRepositoryFake } from '@marketplace/entities/carrier/testing';
import {
  RateCardRepositoryFake,
  provideRateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import { RateCardsStore } from './rate-cards-store';

describe(RateCardsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, rateCardFake } = createStore();
    rateCardFake.setRateCards(rateCardMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(rateCardMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
    expect(store.steps(rateCardMother.build({ status: 'retired' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, rateCardFake } = createStore();
    const rateCard = rateCardMother.build({ status: 'draft' });
    rateCardFake.setRateCards([rateCard]);

    await expect(store.move(rateCard, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(rateCardFake.getRateCards()).toMatchObject([{ status: 'active' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'upload-a-rate-card',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'shipping-desk/rate-cards/upload-a-rate-card',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideRateCardRepositoryFake(),
        provideCarrierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RateCardsStore),
      api: TestBed.inject(ApiClientFake),
      rateCardFake: TestBed.inject(RateCardRepositoryFake),
    };
  }
});
