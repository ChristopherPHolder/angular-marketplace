import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Giving back the old one for credit. */
@Service()
export class TradeInStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'repairs/trade-in';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = ['accepted', 'declined'] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
