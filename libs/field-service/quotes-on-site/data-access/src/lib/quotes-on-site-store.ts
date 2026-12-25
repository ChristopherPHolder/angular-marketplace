import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Prices given at the customer's door. */
@Service()
export class QuotesOnSiteStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'field-service/quotes-on-site';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = [
    'offered',
    'accepted',
    'declined',
    'expired',
  ] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
