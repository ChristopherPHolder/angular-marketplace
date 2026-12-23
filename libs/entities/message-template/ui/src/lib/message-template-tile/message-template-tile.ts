import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { MessageTemplate } from '@marketplace/entities/message-template/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MessageTemplateTitlePipe } from '../message-template-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-message-template-tile',
  imports: [CardLink, Icon, MarketLink, MessageTemplateTitlePipe, NumberPipe],
  templateUrl: './message-template-tile.html',
  styleUrl: './message-template-tile.scss',
})
export class MessageTemplateTile {
  readonly messageTemplate = input.required<MessageTemplate>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
