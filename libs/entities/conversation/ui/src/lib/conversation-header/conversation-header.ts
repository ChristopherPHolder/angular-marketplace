import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  CONVERSATION_KIND_OPTIONS,
  CONVERSATION_STATUSES,
  Conversation,
  conversationOption,
  conversationTitle,
} from '@marketplace/entities/conversation/model';

import { ConversationHighlight } from '../conversation-highlight/conversation-highlight';

/** The top of a page about one conversation. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-conversation-header',
  imports: [Badge, ConversationHighlight, DatePipe, Icon, NumberPipe, TextPipe],
  templateUrl: './conversation-header.html',
  styleUrl: './conversation-header.scss',
})
export class ConversationHeader {
  readonly conversation = input.required<Conversation>();

  protected readonly title = computed(() =>
    conversationTitle(this.conversation()),
  );
  protected readonly status = computed(() =>
    conversationOption(CONVERSATION_STATUSES, this.conversation().status),
  );
  protected readonly kindOption = computed(() =>
    conversationOption(CONVERSATION_KIND_OPTIONS, this.conversation().kind),
  );
}
