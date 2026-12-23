import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideGuideRepositoryFake } from '@marketplace/entities/guide/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { provideReviewRepositoryFake } from '@marketplace/entities/review/testing';
import { FeedsStore } from './feeds-store';

describe(FeedsStore, () => {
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
        provideGuideRepositoryFake(),
        provideReviewRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FeedsStore),
      listingFake: TestBed.inject(ListingRepositoryFake),
    };
  }
});
