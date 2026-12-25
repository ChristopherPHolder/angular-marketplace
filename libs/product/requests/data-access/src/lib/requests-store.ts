import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Asking for a price for something made to order. */
@Service()
export class RequestsStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'product/requests';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = ['accepted', 'declined'] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
