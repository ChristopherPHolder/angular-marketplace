import { Service } from '@angular/core';
import {
  DomainStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { StoreLoader } from '@marketplace/entities/store/data-access';

/** Finds what the places of a page show. */
@Service()
export class PlacesStore extends DomainStore {
  protected readonly domain = 'blocks/places';
  readonly stores = moreOf(StoreLoader);
  readonly shop = oneOf(StoreLoader);
}
