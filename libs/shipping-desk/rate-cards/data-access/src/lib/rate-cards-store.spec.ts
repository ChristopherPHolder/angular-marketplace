import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCarrierRepositoryFake } from '@marketplace/entities/carrier/testing';
import {
  RateCardRepositoryFake,
  provideRateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';
import { RateCardsStore } from './rate-cards-store';

describe(RateCardsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, rateCardFake } = createStore();
    rateCardFake.setRateCards(rateCardMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.rateCards(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.rateCards(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRateCardRepositoryFake(),
        provideCarrierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RateCardsStore),
      rateCardFake: TestBed.inject(RateCardRepositoryFake),
    };
  }
});
