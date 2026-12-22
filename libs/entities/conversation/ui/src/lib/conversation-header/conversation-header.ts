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
  Conversation,
  conversationOption,
} from '@marketplace/entities/conversation/model';

import { ConversationHighlight } from '../conversation-highlight/conversation-highlight';
import { ConversationLabel } from '../conversation-label/conversation-label';
import { ConversationTitlePipe } from '../conversation-title-pipe';

/** The top of a page about one conversation. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-conversation-header',
  imports: [
    Badge,
    ConversationHighlight,
    ConversationLabel,
    ConversationTitlePipe,
    DatePipe,
    Icon,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './conversation-header.html',
  styleUrl: './conversation-header.scss',
})
export class ConversationHeader {
  readonly conversation = input.required<Conversation>();

  protected readonly kindOption = computed(() =>
    conversationOption(CONVERSATION_KIND_OPTIONS, this.conversation().kind),
  );
}
