import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { WantedStore } from './wanted-store';

describe(WantedStore, () => {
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

  it('sends what somebody filled in, and says so', async () => {
    const { store, api } = createStore();

    await store.send('post-a-wanted-ad', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'search/wanted/post-a-wanted-ad',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'wanted.posted' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(WantedStore),
      api: TestBed.inject(ApiClientFake),
      listingFake: TestBed.inject(ListingRepositoryFake),
    };
  }
});
