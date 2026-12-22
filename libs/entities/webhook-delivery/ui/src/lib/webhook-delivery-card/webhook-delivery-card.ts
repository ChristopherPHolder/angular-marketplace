import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WebhookDeliveryHighlight } from '../webhook-delivery-highlight/webhook-delivery-highlight';
import { WebhookDeliveryLabel } from '../webhook-delivery-label/webhook-delivery-label';
import { WebhookDeliveryTitlePipe } from '../webhook-delivery-title-pipe';

/** Message for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-webhook-delivery-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
    WebhookDeliveryHighlight,
    WebhookDeliveryLabel,
    WebhookDeliveryTitlePipe,
  ],
  templateUrl: './webhook-delivery-card.html',
  styleUrl: './webhook-delivery-card.scss',
})
export class WebhookDeliveryCard {
  readonly webhookDelivery = input.required<WebhookDelivery>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
