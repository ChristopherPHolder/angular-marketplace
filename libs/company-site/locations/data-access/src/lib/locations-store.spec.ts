import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  StoreRepositoryFake,
  provideStoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import { LocationsStore } from './locations-store';

describe(LocationsStore, () => {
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

  it('counts the ones that fit', async () => {
    const { store, shopFake } = createStore();
    shopFake.setStores(storeMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideStoreRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LocationsStore),
      shopFake: TestBed.inject(StoreRepositoryFake),
    };
  }
});
