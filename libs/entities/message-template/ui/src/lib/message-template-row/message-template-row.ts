import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MessageTemplate,
  messageTemplateOption,
} from '@marketplace/entities/message-template/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MessageTemplateLabel } from '../message-template-label/message-template-label';
import { MessageTemplateTitlePipe } from '../message-template-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-message-template-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    MarketLink,
    MessageTemplateLabel,
    MessageTemplateTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './message-template-row.html',
  styleUrl: './message-template-row.scss',
})
export class MessageTemplateRow {
  readonly messageTemplate = input.required<MessageTemplate>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly purposeOption = computed(() =>
    messageTemplateOption(
      MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
      this.messageTemplate().purpose,
    ),
  );
  protected readonly channelOption = computed(() =>
    messageTemplateOption(
      MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
      this.messageTemplate().channel,
    ),
  );
}
