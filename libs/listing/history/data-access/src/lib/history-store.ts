import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** What happened to a listing before today. */
@Service()
export class HistoryStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'listing/history';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
