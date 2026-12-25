import { Service } from '@angular/core';
import {
  DomainStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Finds what the measurements of a page show. */
@Service()
export class MeasurementsStore extends DomainStore {
  protected readonly domain = 'product/measurements';
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
