import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Store, StoreDraft } from '@marketplace/entities/store/model';
import {
  StoreLoader,
  StoreRepository,
} from '@marketplace/entities/store/data-access';

/** Where to find the company. */
@Service()
export class LocationsStore extends KindStore<Store, StoreDraft> {
  protected readonly domain = 'company-site/locations';
  protected readonly loader = inject(StoreLoader);
  protected readonly repository = inject(StoreRepository);
}
