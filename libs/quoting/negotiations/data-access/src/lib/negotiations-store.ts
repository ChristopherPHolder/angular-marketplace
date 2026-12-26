import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { ConversationLoader } from '@marketplace/entities/conversation/data-access';

/** The back and forth until both agree. */
@Service()
export class NegotiationsStore extends KindStore<Quote, QuoteDraft> {
  protected readonly domain = 'quoting/negotiations';
  protected readonly loader = inject(QuoteLoader);
  protected readonly repository = inject(QuoteRepository);
  protected override readonly moves = ['accepted', 'declined'] as const;
  readonly conversations = moreOf(ConversationLoader);
  readonly conversation = oneOf(ConversationLoader);
}
