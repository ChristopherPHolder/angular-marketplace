import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Prices agreed for your company. */
@Service()
export class AgreedPricesStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'business/agreed-prices';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
