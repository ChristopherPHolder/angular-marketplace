import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { AvailabilityStore } from '@marketplace/listing/availability/data-access';

/** The sizes, colours and versions of one thing. */
@Service()
export class VariantsStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'listing/variants';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly leavesTracesIn = [inject(AvailabilityStore)];
}
