import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { ConversationRepository } from '@marketplace/entities/conversation/data-access';
import {
  Conversation,
  ConversationDraft,
  CONVERSATION_KIND,
} from '@marketplace/entities/conversation/model';
import { conversationMother } from './conversation.mother';

/** Keeps conversations in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class ConversationRepositoryFake extends KindRepositoryFake<
  Conversation,
  ConversationDraft
> {
  readonly kind = CONVERSATION_KIND;
  protected readonly mother = conversationMother;
}

export function provideConversationRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ConversationRepositoryFake,
    {
      provide: ConversationRepository,
      useExisting: ConversationRepositoryFake,
    },
  ]);
}
