import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';

/** Listings stopped before buyers saw them. */
@Service()
export class ListingScreeningStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'trust-safety/listing-screening';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly moves = ['live', 'rejected', 'paused'] as const;
  readonly businessRules = moreOf(BusinessRuleLoader);
  readonly businessRule = oneOf(BusinessRuleLoader);
}
