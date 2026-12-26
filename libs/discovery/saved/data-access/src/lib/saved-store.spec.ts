import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PersonalStore } from '@marketplace/core/configuration/util';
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

  it('leaves it to the personal settings to remember', () => {
    const store = createStore();
    const personal = TestBed.inject(PersonalStore);
    const kept: unknown[] = [];
    personal.keepWith((...choice) => kept.push(choice));

    store.toggle('demo:5');

    expect(kept).toEqual([['saved', { listings: ['demo:5'] }]]);
  });

  it('knows what the account had saved, and leaves out nonsense', () => {
    const store = createStore();

    TestBed.inject(PersonalStore).use({
      market: {},
      groups: [],
      person: { saved: { listings: ['demo:9', 4], sellers: 'none' } },
    });

    expect(store.listingIds()).toEqual(['demo:9']);
    expect(store.sellerIds()).toEqual([]);
  });

  it('keeps sellers apart from listings', async () => {
    const store = createStore();

    await TestBed.runInInjectionContext(() =>
      savedToggle({ sellerId: 'demo:1' }),
    );

    expect(store.sellerIds()).toEqual(['demo:1']);
    expect(store.listingIds()).toEqual([]);
  });

  it('keeps what a visitor asked for and had saved long ago', async () => {
    const store = createStore();
    store.toggle('demo:1');

    await TestBed.runInInjectionContext(() =>
      savedToggle({ listingId: 'demo:1', turnOn: 'yes' }),
    );

    expect(store.listingIds()).toEqual(['demo:1']);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideListingRepositoryFake(),
        provideSellerRepositoryFake(),
      ],
    });
    TestBed.inject(ListingRepositoryFake).set(listingMother.list(6));
    return TestBed.inject(SavedStore);
  }
});
