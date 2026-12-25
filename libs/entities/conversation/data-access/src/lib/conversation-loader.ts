import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Conversation } from '@marketplace/entities/conversation/model';
import { ConversationRepository } from './conversation-repository';

/** Loads conversations for a page, and follows what is asked for. */
@Service()
export class ConversationLoader extends KindLoader<Conversation> {
  protected readonly repository = inject(ConversationRepository);
}
