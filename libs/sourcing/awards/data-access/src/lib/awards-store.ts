import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { ContractLoader } from '@marketplace/entities/contract/data-access';

/** Deciding who gets the business. */
@Service()
export class AwardsStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'sourcing/awards';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = ['accepted', 'declined'] as const;
  readonly contracts = moreOf(ContractLoader);
  readonly contract = oneOf(ContractLoader);
}
