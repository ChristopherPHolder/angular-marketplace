import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Collection } from '@marketplace/entities/collection/model';
import { CollectionRepository } from './collection-repository';

/** Loads collections for a page, and follows what is asked for. */
@Service()
export class CollectionLoader extends KindLoader<Collection> {
  protected readonly repository = inject(CollectionRepository);
}
