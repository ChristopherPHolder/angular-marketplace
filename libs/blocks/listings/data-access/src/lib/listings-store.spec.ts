import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { ListingsStore } from './listings-store';

describe(ListingsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, listingFake } = createStore();
    listingFake.setListings(listingMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.listings(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.listings(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ListingsStore),
      listingFake: TestBed.inject(ListingRepositoryFake),
    };
  }
});
