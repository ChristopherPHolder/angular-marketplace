import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Offers to customers from draft to closed. */
@Service()
export class HomeStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'quoting/home';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = [
    'offered',
    'accepted',
    'declined',
  ] as const;
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
