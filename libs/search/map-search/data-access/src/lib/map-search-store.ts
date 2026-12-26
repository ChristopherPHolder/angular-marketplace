import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { FiltersStore } from '@marketplace/search/filters/data-access';
import { AddressLoader } from '@marketplace/entities/address/data-access';

/** Searching by place. */
@Service()
export class MapSearchStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'search/map-search';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly leavesTracesIn = [inject(FiltersStore)];
  readonly addresses = moreOf(AddressLoader);
  readonly address = oneOf(AddressLoader);
}
