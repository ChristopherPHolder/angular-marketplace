import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CONVERSATION_KIND_OPTIONS,
  Conversation,
  conversationOption,
} from '@marketplace/entities/conversation/model';

import { ConversationLabel } from '../conversation-label/conversation-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-conversation-summary',
  imports: [Badge, ConversationLabel, DatePipe, NumberPipe, TextPipe],
  templateUrl: './conversation-summary.html',
  styleUrl: './conversation-summary.scss',
})
export class ConversationSummary {
  readonly conversation = input.required<Conversation>();

  protected readonly kindOption = computed(() =>
    conversationOption(CONVERSATION_KIND_OPTIONS, this.conversation().kind),
  );
}
