import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Webhook } from '@marketplace/entities/webhook/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WebhookHighlight } from '../webhook-highlight/webhook-highlight';
import { WebhookLabel } from '../webhook-label/webhook-label';
import { WebhookTitlePipe } from '../webhook-title-pipe';

/** Webhook for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-webhook-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
    WebhookHighlight,
    WebhookLabel,
    WebhookTitlePipe,
  ],
  templateUrl: './webhook-card.html',
  styleUrl: './webhook-card.scss',
})
export class WebhookCard {
  readonly webhook = input.required<Webhook>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
