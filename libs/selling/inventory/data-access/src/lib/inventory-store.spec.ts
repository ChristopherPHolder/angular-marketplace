import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { ListingStatus } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { InventoryStore } from './inventory-store';

describe(InventoryStore, () => {
  it('lists again after something was removed', async () => {
    const { store, listingFake } = createStore();
    listingFake.setListings(listingMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('leaves it to us what goes live the first time', () => {
    const { store } = createStore();
    const stepsFrom = (status: ListingStatus) =>
      store.steps(listingMother.build({ status }));

    expect(stepsFrom('draft')).toEqual(['review']);
    expect(stepsFrom('review')).toEqual(['draft']);
    expect(stepsFrom('paused')).toContain('live');
    expect(stepsFrom('live')).not.toContain('expired');
  });

  it('takes a step', async () => {
    const { store, listingFake } = createStore();
    const listing = listingMother.build({ status: 'paused' });
    listingFake.setListings([listing]);

    await expect(store.move(listing, 'live')).resolves.toMatchObject({
      status: 'live',
    });

    expect(listingFake.getListings()).toMatchObject([{ status: 'live' }]);
  });

  it('loads again when it hears something', async () => {
    const { store, listingFake } = createStore();
    listingFake.setListings(listingMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    listingFake.setListings(listingMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'listing.blocked',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('changes many, each in its own way, and says which stayed', async () => {
    const { store, listingFake } = createStore();
    listingFake.setListings(listingMother.list(2));

    const stayed = await store.changeAll(
      new Map([
        ['demo:1', { quantity: 4 }],
        ['demo:gone', { quantity: 9 }],
        ['demo:2', { title: 'Another name' }],
      ]),
    );

    expect(stayed).toEqual(['demo:gone']);
    expect(listingFake.getListings()).toMatchObject([
      { quantity: 4 },
      { title: 'Another name' },
    ]);
  });

  it('keeps the old ones on screen until the new ones are there', async () => {
    const { store, listingFake } = createStore();
    listingFake.setListings(listingMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    listingFake.setListings(listingMother.list(2));
    store.refresh();
    TestBed.tick();

    expect(page.isLoading()).toBe(true);
    expect(page.value()?.total).toBe(1);
    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(InventoryStore),
      listingFake: TestBed.inject(ListingRepositoryFake),
    };
  }
});
