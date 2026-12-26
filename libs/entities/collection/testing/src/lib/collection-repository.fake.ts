import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { CollectionRepository } from '@marketplace/entities/collection/data-access';
import {
  Collection,
  CollectionDraft,
  COLLECTION_KIND,
} from '@marketplace/entities/collection/model';
import { collectionMother } from './collection.mother';

/** Keeps collections in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class CollectionRepositoryFake extends KindRepositoryFake<
  Collection,
  CollectionDraft
> {
  readonly kind = COLLECTION_KIND;
  protected readonly mother = collectionMother;
}

export function provideCollectionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CollectionRepositoryFake,
    { provide: CollectionRepository, useExisting: CollectionRepositoryFake },
  ]);
}
