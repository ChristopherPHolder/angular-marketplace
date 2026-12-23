import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  StoreRepositoryFake,
  provideStoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import { PlacesStore } from './places-store';

describe(PlacesStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, storeFake } = createStore();
    storeFake.setStores(storeMother.list(3));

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
      ],
    });
    return {
      store: TestBed.inject(PlacesStore),
      storeFake: TestBed.inject(StoreRepositoryFake),
    };
  }
});
