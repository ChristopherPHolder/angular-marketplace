import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** What others charge for similar things. */
@Service()
export class CompetitorWatchStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'contract-pricing/competitor-watch';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
