import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { StoragePlace } from '@marketplace/entities/storage-place/model';
import { StoragePlaceRepository } from './storage-place-repository';

/** Loads storage places for a page, and follows what is asked for. */
@Service()
export class StoragePlaceLoader extends KindLoader<StoragePlace> {
  protected readonly repository = inject(StoragePlaceRepository);
}
