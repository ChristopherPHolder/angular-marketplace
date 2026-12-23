import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { providePlanRepositoryFake } from '@marketplace/entities/plan/testing';
import {
  StoreRepositoryFake,
  provideStoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import { CapacityStore } from './capacity-store';

describe(CapacityStore, () => {
  it('lists again after something was removed', async () => {
    const { store, shopFake } = createStore();
    shopFake.setStores(storeMother.list(3));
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
      store.steps(storeMother.build({ status: 'planned' })),
    ).toContainEqual({ value: 'open', label: 'Open again' });
    expect(store.steps(storeMother.build({ status: 'closed' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, shopFake } = createStore();
    const shop = storeMother.build({ status: 'planned' });
    shopFake.setStores([shop]);

    await expect(store.move(shop, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(shopFake.getStores()).toMatchObject([{ status: 'open' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'plan-warehouse-capacity',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'planning/capacity/plan-warehouse-capacity',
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
        provideStoreRepositoryFake(),
        providePlanRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CapacityStore),
      api: TestBed.inject(ApiClientFake),
      shopFake: TestBed.inject(StoreRepositoryFake),
    };
  }
});
