import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Conversation } from '@marketplace/entities/conversation/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ConversationHighlight } from '../conversation-highlight/conversation-highlight';
import { ConversationLabel } from '../conversation-label/conversation-label';
import { ConversationTitlePipe } from '../conversation-title-pipe';

/** Conversation for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-conversation-card',
  imports: [
    Card,
    CardLink,
    ConversationHighlight,
    ConversationLabel,
    ConversationTitlePipe,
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
}
