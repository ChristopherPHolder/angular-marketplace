import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CollectionRepositoryFake,
  collectionMother,
  provideCollectionRepositoryFake,
} from '@marketplace/entities/collection/testing';
import { provideSeasonRepositoryFake } from '@marketplace/entities/season/testing';
import { CollectionsPlanningStore } from './collections-planning-store';

describe(CollectionsPlanningStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, collectionFake } = createStore();
    collectionFake.setCollections(collectionMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.collections(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.collections(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCollectionRepositoryFake(),
        provideSeasonRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CollectionsPlanningStore),
      collectionFake: TestBed.inject(CollectionRepositoryFake),
    };
  }
});
