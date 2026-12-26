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
import { HelpStore } from '@marketplace/communication/help/data-access';
import { CasesStore } from '@marketplace/communication/cases/data-access';

/** Quick answers by a machine. */
@Service()
export class AssistantStore extends KindStore<Conversation, ConversationDraft> {
  protected readonly domain = 'communication/assistant';
  protected readonly loader = inject(ConversationLoader);
  protected readonly repository = inject(ConversationRepository);
  protected override readonly moves = ['archived'] as const;
  protected override readonly leavesTracesIn = [
    inject(HelpStore),
    inject(CasesStore),
  ];
}
