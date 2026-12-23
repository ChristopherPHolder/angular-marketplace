import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideGoalRepositoryFake } from '@marketplace/entities/goal/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { GrowthAdvisorStore } from './growth-advisor-store';

describe(GrowthAdvisorStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(listingMother.build({ status: 'review' })),
    ).toContainEqual({ value: 'live', label: 'Put it online' });
    expect(store.steps(listingMother.build({ status: 'draft' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, listingFake } = createStore();
    const listing = listingMother.build({ status: 'review' });
    listingFake.setListings([listing]);

    await expect(store.move(listing, 'live')).resolves.toMatchObject({
      status: 'live',
    });

    expect(listingFake.getListings()).toMatchObject([{ status: 'live' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'accept-a-suggestion',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'seller-success/growth-advisor/accept-a-suggestion',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
        provideGoalRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(GrowthAdvisorStore),
      api: TestBed.inject(ApiClientFake),
      listingFake: TestBed.inject(ListingRepositoryFake),
    };
  }
});
