import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  BrowserStorageFake,
  provideBrowserStorageFake,
} from '@marketplace/core/storage/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { provideSellerRepositoryFake } from '@marketplace/entities/seller/testing';
import { SavedStore } from './saved-store';
import { savedToggle } from './saved-toggle';

describe(SavedStore, () => {
  it('saves with the newest first, and lets go again', () => {
    const store = createStore();

    store.toggle('demo:1');
    store.toggle('demo:2');
    store.toggle('demo:3');
    store.toggle('demo:2');

    expect(store.listingIds()).toEqual(['demo:3', 'demo:1']);
    expect(store.isSaved('demo:2')).toBe(false);
  });

  it('loads what was saved', async () => {
    const store = createStore();
    store.toggle('demo:4');

    const listings = TestBed.runInInjectionContext(() => store.list());

    await expect
      .poll(() => listings.value()?.map(({ id }) => id))
      .toEqual(['demo:4']);
  });

  it('remembers it for the next visit', () => {
    const store = createStore();

    store.toggle('demo:5');

    expect(TestBed.inject(BrowserStorageFake).get('saved:wheels')).toEqual({
      listings: ['demo:5'],
      sellers: [],
    });
  });

  it('keeps sellers apart from listings', async () => {
    const store = createStore();

    await TestBed.runInInjectionContext(() =>
      savedToggle({ sellerId: 'demo:1' }),
    );

    expect(store.sellerIds()).toEqual(['demo:1']);
    expect(store.listingIds()).toEqual([]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideBrowserStorageFake(),
        provideListingRepositoryFake(),
        provideSellerRepositoryFake(),
      ],
    });
    TestBed.inject(ListingRepositoryFake).setListings(listingMother.list(6));
    return TestBed.inject(SavedStore);
  }
});
