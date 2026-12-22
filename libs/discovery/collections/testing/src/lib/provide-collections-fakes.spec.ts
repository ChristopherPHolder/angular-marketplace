import { TestBed } from '@angular/core/testing';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { CollectionRepository } from '@marketplace/entities/collection/data-access';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import { provideCollectionsFakes } from './provide-collections-fakes';

describe(provideCollectionsFakes, () => {
  it('starts with a few collections', async () => {
    TestBed.configureTestingModule({ providers: [provideCollectionsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CollectionsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCollectionsFakes({
          collections: [collectionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(CollectionRepositoryFake).getCollections(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCollectionsFakes()] });
    TestBed.inject(CollectionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CollectionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
