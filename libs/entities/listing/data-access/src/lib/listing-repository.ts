import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Listing,
  ListingDraft,
  LISTING_KIND,
} from '@marketplace/entities/listing/model';

/** The listings of the current market, from our own backend. */
@Service()
export class ListingRepository extends KindRepository<Listing, ListingDraft> {
  readonly kind = LISTING_KIND;
}
