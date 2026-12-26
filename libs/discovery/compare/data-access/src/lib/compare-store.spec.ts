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
import { compareToggle } from './compare-toggle';
import { CompareStore } from './compare-store';

describe(CompareStore, () => {
  it('makes room for a fifth by letting the first go', () => {
    const store = createStore();

    for (const id of ['demo:1', 'demo:2', 'demo:3', 'demo:4', 'demo:5'])
      store.add(id);

    expect(store.ids()).toEqual(['demo:2', 'demo:3', 'demo:4', 'demo:5']);
    expect(store.isFull()).toBe(true);
  });

  it('never has the same one twice', () => {
    const store = createStore();
    store.add('demo:1');

    store.add('demo:1');

    expect(store.ids()).toEqual(['demo:1']);
  });

  it('takes one out when somebody asks for it again', async () => {
    const store = createStore();
    const toggle = (listingId: string) =>
      TestBed.runInInjectionContext(() => compareToggle({ listingId }));
    await toggle('demo:1');
    await toggle('demo:2');

    await toggle('demo:1');

    expect(store.ids()).toEqual(['demo:2']);
  });

  it('loads them in the order they came', async () => {
    const store = createStore();
    store.add('demo:3');
    store.add('demo:1');

    const listings = TestBed.runInInjectionContext(() => store.list());

    await expect
      .poll(() => listings.value()?.map(({ id }) => id))
      .toEqual(['demo:3', 'demo:1']);
  });

  it('forgets them all at once', () => {
    const store = createStore();
    store.add('demo:1');

    store.clear();

    expect(store.ids()).toEqual([]);
    expect(TestBed.inject(BrowserStorageFake).get('compare:wheels')).toEqual(
      [],
    );
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideBrowserStorageFake(),
        provideListingRepositoryFake(),
      ],
    });
    TestBed.inject(ListingRepositoryFake).set(listingMother.list(6));
    return TestBed.inject(CompareStore);
  }
});
