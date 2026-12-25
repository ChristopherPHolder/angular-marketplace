import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  StoragePlace,
  StoragePlaceDraft,
} from '@marketplace/entities/storage-place/model';
import {
  StoragePlaceLoader,
  StoragePlaceRepository,
} from '@marketplace/entities/storage-place/data-access';

/** Where each thing lies. */
@Service()
export class PlacesStore extends KindStore<StoragePlace, StoragePlaceDraft> {
  protected readonly domain = 'warehouse/places';
  protected readonly loader = inject(StoragePlaceLoader);
  protected readonly repository = inject(StoragePlaceRepository);
  protected override readonly moves = ['blocked', 'open', 'closed'] as const;
}
