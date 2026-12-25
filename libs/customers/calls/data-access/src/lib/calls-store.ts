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
import { TimelinesStore } from '@marketplace/customers/timelines/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Phoning customers. */
@Service()
export class CallsStore extends KindStore<Conversation, ConversationDraft> {
  protected readonly domain = 'customers/calls';
  protected readonly loader = inject(ConversationLoader);
  protected readonly repository = inject(ConversationRepository);
  protected override readonly leavesTracesIn = [inject(TimelinesStore)];
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
