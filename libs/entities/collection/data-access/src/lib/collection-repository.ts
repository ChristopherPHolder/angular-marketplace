import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Collection,
  CollectionDraft,
  COLLECTION_KIND,
} from '@marketplace/entities/collection/model';

/** The collections of the current market, from our own backend. */
@Service()
export class CollectionRepository extends KindRepository<
  Collection,
  CollectionDraft
> {
  readonly kind = COLLECTION_KIND;
}
