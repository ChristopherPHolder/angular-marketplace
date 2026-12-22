import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { MessageTemplate } from '@marketplace/entities/message-template/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MessageTemplateHighlight } from '../message-template-highlight/message-template-highlight';
import { MessageTemplateLabel } from '../message-template-label/message-template-label';
import { MessageTemplateTitlePipe } from '../message-template-title-pipe';

/** Message for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-message-template-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MessageTemplateHighlight,
    MessageTemplateLabel,
    MessageTemplateTitlePipe,
    TextPipe,
  ],
  templateUrl: './message-template-card.html',
  styleUrl: './message-template-card.scss',
})
export class MessageTemplateCard {
  readonly messageTemplate = input.required<MessageTemplate>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
