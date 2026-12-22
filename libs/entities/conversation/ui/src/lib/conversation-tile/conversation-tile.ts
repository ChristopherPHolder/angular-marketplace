import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  Conversation,
  conversationTitle,
} from '@marketplace/entities/conversation/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-conversation-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe],
  templateUrl: './conversation-tile.html',
  styleUrl: './conversation-tile.scss',
})
export class ConversationTile {
  readonly conversation = input.required<Conversation>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    conversationTitle(this.conversation()),
  );
}
