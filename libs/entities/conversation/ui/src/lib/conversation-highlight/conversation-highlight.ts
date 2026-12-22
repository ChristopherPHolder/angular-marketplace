import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  Conversation,
  lastMessageOf,
} from '@marketplace/entities/conversation/model';

/** What people look for in a conversation. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-conversation-highlight',
  imports: [Badge, TextPipe],
  templateUrl: './conversation-highlight.html',
  styleUrl: './conversation-highlight.scss',
})
export class ConversationHighlight {
  readonly conversation = input.required<Conversation>();

  protected readonly last = computed(() => lastMessageOf(this.conversation()));
}
