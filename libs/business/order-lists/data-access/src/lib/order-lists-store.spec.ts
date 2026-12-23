import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CollectionRepositoryFake,
  collectionMother,
  provideCollectionRepositoryFake,
} from '@marketplace/entities/collection/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { OrderListsStore } from './order-lists-store';

describe(OrderListsStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(collectionMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'published', label: 'Publish' });
  });

  it('takes a step', async () => {
    const { store, collectionFake } = createStore();
    const collection = collectionMother.build({ status: 'draft' });
    collectionFake.setCollections([collection]);

    await expect(store.move(collection, 'published')).resolves.toMatchObject({
      status: 'published',
    });

    expect(collectionFake.getCollections()).toMatchObject([
      { status: 'published' },
    ]);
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
      store: TestBed.inject(OrderListsStore),
      collectionFake: TestBed.inject(CollectionRepositoryFake),
    };
  }
});
