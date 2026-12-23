import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideStockItemRepositoryFake } from '@marketplace/entities/stock-item/testing';
import {
  StoreRepositoryFake,
  provideStoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import { NodesStore } from './nodes-store';

describe(NodesStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, shopFake } = createStore();
    shopFake.setStores(storeMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.stores(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.stores(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideStoreRepositoryFake(),
        provideStockItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(NodesStore),
      shopFake: TestBed.inject(StoreRepositoryFake),
    };
  }
});
