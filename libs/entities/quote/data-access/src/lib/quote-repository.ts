import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Quote,
  QuoteDraft,
  QUOTE_KIND,
} from '@marketplace/entities/quote/model';

/** The quotes of the current market, from our own backend. */
@Service()
export class QuoteRepository extends KindRepository<Quote, QuoteDraft> {
  readonly kind = QUOTE_KIND;
}
