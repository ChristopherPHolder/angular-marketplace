import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { providePromotionRepositoryFake } from '@marketplace/entities/promotion/testing';
import { DealsStore } from './deals-store';

describe(DealsStore, () => {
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

  it('counts the ones that fit', async () => {
    const { store, listingFake } = createStore();
    listingFake.setListings(listingMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('loads again when it hears something', async () => {
    const { store, listingFake } = createStore();
    listingFake.setListings(listingMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    listingFake.setListings(listingMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'campaign.started',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideListingRepositoryFake(),
        providePromotionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DealsStore),
      listingFake: TestBed.inject(ListingRepositoryFake),
    };
  }
});
