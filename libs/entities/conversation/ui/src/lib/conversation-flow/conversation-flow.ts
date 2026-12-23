import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CONVERSATION_STATUSES,
  Conversation,
  nextConversationStatuses,
} from '@marketplace/entities/conversation/model';

/** Every status one conversation can have, where it is now and what may come next. */
@Component({
  selector: 'entity-conversation-flow',
  imports: [TextPipe],
  templateUrl: './conversation-flow.html',
  styleUrl: './conversation-flow.scss',
})
export class ConversationFlow {
  readonly conversation = input.required<Conversation>();

  protected readonly looking = linkedSignal(() => this.conversation().status);
  protected readonly steps = computed(() => {
    const next = nextConversationStatuses(this.conversation());
    return CONVERSATION_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.conversation().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextConversationStatuses({
      ...this.conversation(),
      status: this.looking(),
    });
    return CONVERSATION_STATUSES.filter(({ value }) => next.includes(value));
  });
}
