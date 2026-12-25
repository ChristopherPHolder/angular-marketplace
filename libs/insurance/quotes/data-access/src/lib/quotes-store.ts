import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { CoverLoader } from '@marketplace/entities/cover/data-access';

/** Prices offered for a cover. */
@Service()
export class QuotesStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'insurance/quotes';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = [
    'offered',
    'accepted',
    'declined',
  ] as const;
  readonly covers = moreOf(CoverLoader);
  readonly cover = oneOf(CoverLoader);
}
