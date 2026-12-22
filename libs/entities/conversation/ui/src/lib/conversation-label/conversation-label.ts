import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CONVERSATION_STATUSES,
  Conversation,
  conversationOption,
} from '@marketplace/entities/conversation/model';

/** Where it stands, in a word and a color: open, archived, blocked. */
@Component({
  selector: 'entity-conversation-label',
  imports: [Badge, TextPipe],
  templateUrl: './conversation-label.html',
  styleUrl: './conversation-label.scss',
})
export class ConversationLabel {
  readonly conversation = input.required<Conversation>();

  protected readonly status = computed(() =>
    conversationOption(CONVERSATION_STATUSES, this.conversation().status),
  );
}
