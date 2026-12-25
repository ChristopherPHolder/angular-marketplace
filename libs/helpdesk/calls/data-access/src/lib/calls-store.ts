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
import { CaseLoader } from '@marketplace/entities/case/data-access';

/** Phone calls, what was said, and who calls back. */
@Service()
export class CallsStore extends KindStore<Conversation, ConversationDraft> {
  protected readonly domain = 'helpdesk/calls';
  protected readonly loader = inject(ConversationLoader);
  protected readonly repository = inject(ConversationRepository);
  protected override readonly moves = ['archived', 'open'] as const;
  readonly cases = moreOf(CaseLoader);
  readonly supportCase = oneOf(CaseLoader);
}
