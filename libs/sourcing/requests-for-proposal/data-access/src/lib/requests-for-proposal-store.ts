import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { DocumentLoader } from '@marketplace/entities/document/data-access';

/** Formal proposals with price and terms. */
@Service()
export class RequestsForProposalStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'sourcing/requests-for-proposal';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = ['accepted', 'declined'] as const;
  readonly documents = moreOf(DocumentLoader);
  readonly document = oneOf(DocumentLoader);
}
