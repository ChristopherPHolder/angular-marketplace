import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** Events where suppliers compete for business. */
@Service()
export class HomeStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'sourcing/home';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = ['accepted', 'declined'] as const;
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
