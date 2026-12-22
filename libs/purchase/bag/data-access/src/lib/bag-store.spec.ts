import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  BrowserStorageFake,
  provideBrowserStorageFake,
} from '@marketplace/core/storage/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { bagAdd } from './bag-add';
import { bagItems, bagTotal } from './bag-line';
import { BagStore } from './bag-store';

describe(BagStore, () => {
  it('adds up the same thing in one line', () => {
    const store = createStore();

    store.add('demo:1');
    store.add('demo:2', 2);
    store.add('demo:1', 3);

    expect(store.lines()).toEqual([
      { listingId: 'demo:1', quantity: 4 },
      { listingId: 'demo:2', quantity: 2 },
    ]);
    expect(store.count()).toBe(6);
  });

  it('knows what everything costs at the price of today', async () => {
    const store = createStore();
    TestBed.inject(ListingRepositoryFake).setListings([
      listingMother.build({
        id: 'demo:1',
        price: { amount: 30, currency: 'EUR' },
      }),
      listingMother.build({
        id: 'demo:2',
        price: { amount: 12, currency: 'EUR' },
      }),
    ]);
    store.add('demo:1', 2);
    store.add('demo:2');

    const listings = TestBed.runInInjectionContext(() => store.listings());

    await expect
      .poll(() => bagTotal(bagItems(store.lines(), listings.value() ?? [])))
      .toEqual({ amount: 72, currency: 'EUR' });
  });

  it('takes something out at zero, and puts something aside', () => {
    const store = createStore();
    store.add('demo:1');
    store.add('demo:2');

    store.changeQuantity('demo:1', 0);
    store.moveToLater('demo:2');

    expect(store.lines()).toEqual([]);
    expect(store.later()).toEqual(['demo:2']);
  });

  it('finds its bag again on the next visit', async () => {
    const store = createStore();

    TestBed.inject(BrowserStorageFake).set('bag:wheels', {
      lines: [{ listingId: 'demo:3', quantity: 1 }],
      later: [],
    });

    await expect.poll(() => store.count()).toBe(1);
  });

  it('says that something was added', async () => {
    createStore();

    await TestBed.runInInjectionContext(() =>
      bagAdd({ listingId: 'demo:1', quantity: '2' }),
    );

    expect(TestBed.inject(BagStore).count()).toBe(2);
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'bag.item-added' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideBrowserStorageFake(),
        provideListingRepositoryFake(),
      ],
    });
    TestBed.inject(ListingRepositoryFake).setListings(listingMother.list(6));
    return TestBed.inject(BagStore);
  }
});
