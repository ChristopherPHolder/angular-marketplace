import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CollectionRepositoryFake,
  collectionMother,
  provideCollectionRepositoryFake,
} from '@marketplace/entities/collection/testing';
import { provideSeasonRepositoryFake } from '@marketplace/entities/season/testing';
import { CollectionsPlanningStore } from './collections-planning-store';

describe(CollectionsPlanningStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'fill-a-collection-by-rules',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'merchandising/collections-planning/fill-a-collection-by-rules',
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
        provideCollectionRepositoryFake(),
        provideSeasonRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CollectionsPlanningStore),
      api: TestBed.inject(ApiClientFake),
      collectionFake: TestBed.inject(CollectionRepositoryFake),
    };
  }
});
