import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Store } from '@marketplace/entities/store/model';
import { StoreRepository } from './store-repository';

/** Loads stores for a page, and follows what is asked for. */
@Service()
export class StoreLoader extends KindLoader<Store> {
  protected readonly repository = inject(StoreRepository);
}
