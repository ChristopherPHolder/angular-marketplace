import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCollectionRepositoryFake } from '@marketplace/entities/collection/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { ShopfrontsStore } from './shopfronts-store';

describe(ShopfrontsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, sellerFake } = createStore();
    sellerFake.setSellers(sellerMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.sellers(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.sellers(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideSellerRepositoryFake(),
        provideListingRepositoryFake(),
        provideCollectionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ShopfrontsStore),
      sellerFake: TestBed.inject(SellerRepositoryFake),
    };
  }
});
