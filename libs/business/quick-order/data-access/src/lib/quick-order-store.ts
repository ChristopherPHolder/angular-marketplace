import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';

/** Ordering by article number. */
@Service()
export class QuickOrderStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'business/quick-order';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
}
