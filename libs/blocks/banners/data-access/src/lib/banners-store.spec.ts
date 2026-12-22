import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  PromotionRepositoryFake,
  promotionMother,
  providePromotionRepositoryFake,
} from '@marketplace/entities/promotion/testing';
import { BannersStore } from './banners-store';

describe(BannersStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, promotionFake } = createStore();
    promotionFake.setPromotions(promotionMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.promotions(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.promotions(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        providePromotionRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BannersStore),
      promotionFake: TestBed.inject(PromotionRepositoryFake),
    };
  }
});
