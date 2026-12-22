import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CollectionRepositoryFake,
  collectionMother,
  provideCollectionRepositoryFake,
} from '@marketplace/entities/collection/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { CollectionsStore } from './collections-store';

describe(CollectionsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, collectionFake } = createStore();
    collectionFake.setCollections(collectionMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, collectionFake } = createStore();
    collectionFake.setCollections(collectionMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCollectionRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CollectionsStore),
      collectionFake: TestBed.inject(CollectionRepositoryFake),
    };
  }
});
