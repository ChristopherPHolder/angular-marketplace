import { TestBed } from '@angular/core/testing';
import { CollectionRepository } from '@marketplace/entities/collection/data-access';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import { provideCollectionsPlanningFakes } from './provide-collections-planning-fakes';

describe(provideCollectionsPlanningFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCollectionsPlanningFakes({
          collections: [collectionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(CollectionRepositoryFake).getCollections(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideCollectionsPlanningFakes()],
    });
    TestBed.inject(CollectionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CollectionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
