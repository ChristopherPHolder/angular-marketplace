import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CONVERSATION_KIND_OPTIONS,
  CONVERSATION_STATUSES,
  Conversation,
  conversationOption,
} from '@marketplace/entities/conversation/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-conversation-summary',
  imports: [Badge, DatePipe, NumberPipe, TextPipe],
  templateUrl: './conversation-summary.html',
  styleUrl: './conversation-summary.scss',
})
export class ConversationSummary {
  readonly conversation = input.required<Conversation>();

  protected readonly status = computed(() =>
    conversationOption(CONVERSATION_STATUSES, this.conversation().status),
  );
  protected readonly kindOption = computed(() =>
    conversationOption(CONVERSATION_KIND_OPTIONS, this.conversation().kind),
  );
}
