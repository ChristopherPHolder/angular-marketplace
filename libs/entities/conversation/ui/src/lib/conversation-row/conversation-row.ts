import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  CONVERSATION_KIND_OPTIONS,
  CONVERSATION_STATUSES,
  Conversation,
  conversationOption,
  conversationTitle,
} from '@marketplace/entities/conversation/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-conversation-row',
  imports: [Badge, CardLink, DatePipe, Icon, MarketLink, NumberPipe, TextPipe],
  templateUrl: './conversation-row.html',
  styleUrl: './conversation-row.scss',
})
export class ConversationRow {
  readonly conversation = input.required<Conversation>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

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
