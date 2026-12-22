import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import {
  Conversation,
  conversationTitle,
} from '@marketplace/entities/conversation/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-conversation-label',
  imports: [Icon, MarketLink],
  templateUrl: './conversation-label.html',
  styleUrl: './conversation-label.scss',
})
export class ConversationLabel {
  readonly conversation = input.required<Conversation>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() =>
    conversationTitle(this.conversation()),
  );
}
