import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Conversation,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';
import {
  ConversationLoader,
  ConversationRepository,
} from '@marketplace/entities/conversation/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Questions answered while the customer waits. */
@Service()
export class LiveChatStore extends KindStore<Conversation, ConversationDraft> {
  protected readonly domain = 'helpdesk/live-chat';
  protected readonly loader = inject(ConversationLoader);
  protected readonly repository = inject(ConversationRepository);
  protected override readonly moves = ['archived', 'blocked', 'open'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
