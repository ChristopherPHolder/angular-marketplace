import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Conversation,
  ConversationDraft,
  CONVERSATION_KIND,
} from '@marketplace/entities/conversation/model';

/** The conversations of the current market, from our own backend. */
@Service()
export class ConversationRepository extends KindRepository<
  Conversation,
  ConversationDraft
> {
  readonly kind = CONVERSATION_KIND;
}
