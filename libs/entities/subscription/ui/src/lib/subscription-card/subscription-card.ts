import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Subscription } from '@marketplace/entities/subscription/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SubscriptionHighlight } from '../subscription-highlight/subscription-highlight';
import { SubscriptionLabel } from '../subscription-label/subscription-label';
import { SubscriptionTitlePipe } from '../subscription-title-pipe';

/** Subscription for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-subscription-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    SubscriptionHighlight,
    SubscriptionLabel,
    SubscriptionTitlePipe,
    TextPipe,
  ],
  templateUrl: './subscription-card.html',
  styleUrl: './subscription-card.scss',
})
export class SubscriptionCard {
  readonly subscription = input.required<Subscription>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
