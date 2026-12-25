import { Service } from '@angular/core';
import {
  DomainStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Finds what the seasons of a page show. */
@Service()
export class SeasonsStore extends DomainStore {
  protected readonly domain = 'product/seasons';
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
