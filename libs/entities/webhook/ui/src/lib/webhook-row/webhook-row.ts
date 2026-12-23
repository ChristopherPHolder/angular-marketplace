import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Webhook } from '@marketplace/entities/webhook/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WebhookLabel } from '../webhook-label/webhook-label';
import { WebhookTitlePipe } from '../webhook-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-webhook-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
    WebhookLabel,
    WebhookTitlePipe,
  ],
  templateUrl: './webhook-row.html',
  styleUrl: './webhook-row.scss',
})
export class WebhookRow {
  readonly webhook = input.required<Webhook>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
