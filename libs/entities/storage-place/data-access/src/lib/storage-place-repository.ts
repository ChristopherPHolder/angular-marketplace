import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  StoragePlace,
  StoragePlaceDraft,
  STORAGE_PLACE_KIND,
} from '@marketplace/entities/storage-place/model';

/** The storage places of the current market, from our own backend. */
@Service()
export class StoragePlaceRepository extends KindRepository<
  StoragePlace,
  StoragePlaceDraft
> {
  readonly kind = STORAGE_PLACE_KIND;
}
