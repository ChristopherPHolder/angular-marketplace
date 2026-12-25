import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import {
  Listing,
  ListingDraft,
  LISTING_KIND,
} from '@marketplace/entities/listing/model';
import { listingMother } from './listing.mother';

/** Keeps listings in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class ListingRepositoryFake extends KindRepositoryFake<
  Listing,
  ListingDraft
> {
  readonly kind = LISTING_KIND;
  protected readonly mother = listingMother;
}

export function provideListingRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ListingRepositoryFake,
    { provide: ListingRepository, useExisting: ListingRepositoryFake },
  ]);
}
