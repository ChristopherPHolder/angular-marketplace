import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WebhookDeliveryLabel } from '../webhook-delivery-label/webhook-delivery-label';
import { WebhookDeliveryTitlePipe } from '../webhook-delivery-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-webhook-delivery-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
    WebhookDeliveryLabel,
    WebhookDeliveryTitlePipe,
  ],
  templateUrl: './webhook-delivery-row.html',
  styleUrl: './webhook-delivery-row.scss',
})
export class WebhookDeliveryRow {
  readonly webhookDelivery = input.required<WebhookDelivery>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
