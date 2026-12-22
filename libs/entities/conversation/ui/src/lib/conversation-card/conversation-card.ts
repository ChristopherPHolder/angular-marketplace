import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  CONVERSATION_STATUSES,
  Conversation,
  conversationOption,
  conversationTitle,
} from '@marketplace/entities/conversation/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ConversationHighlight } from '../conversation-highlight/conversation-highlight';

/** Conversation for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-conversation-card',
  imports: [
    Badge,
    Card,
    CardLink,
    ConversationHighlight,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './conversation-card.html',
  styleUrl: './conversation-card.scss',
})
export class ConversationCard {
  readonly conversation = input.required<Conversation>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    conversationTitle(this.conversation()),
  );
  protected readonly status = computed(() =>
    conversationOption(CONVERSATION_STATUSES, this.conversation().status),
  );
}
