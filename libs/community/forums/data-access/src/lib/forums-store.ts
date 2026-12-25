import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  Conversation,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';
import {
  ConversationLoader,
  ConversationRepository,
} from '@marketplace/entities/conversation/data-access';
import { MembersStore } from '@marketplace/community/members/data-access';

/** Talking about what people like. */
@Service()
export class ForumsStore extends KindStore<Conversation, ConversationDraft> {
  protected readonly domain = 'community/forums';
  protected readonly loader = inject(ConversationLoader);
  protected readonly repository = inject(ConversationRepository);
  protected override readonly moves = ['archived'] as const;
  protected override readonly leavesTracesIn = [inject(MembersStore)];
}
