import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { StoreLoader } from '@marketplace/entities/store/data-access';
import { Store } from '@marketplace/entities/store/model';

/** Finds what the places of a page show. */
@Service()
export class PlacesStore {
  private readonly storesLoader = inject(StoreLoader);

  stores(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Store> | undefined> {
    return this.storesLoader.list(request);
  }

  store(id: () => string | undefined): ResourceRef<Store | undefined> {
    return this.storesLoader.one(id);
  }
}
