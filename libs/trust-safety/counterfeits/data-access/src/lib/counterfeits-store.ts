import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Fakes, and the brands they copy. */
@Service()
export class CounterfeitsStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'trust-safety/counterfeits';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly moves = ['rejected', 'paused'] as const;
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
