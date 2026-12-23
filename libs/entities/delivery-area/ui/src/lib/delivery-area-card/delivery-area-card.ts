import { Component, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { DeliveryArea } from '@marketplace/entities/delivery-area/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { DeliveryAreaHighlight } from '../delivery-area-highlight/delivery-area-highlight';
import { DeliveryAreaLabel } from '../delivery-area-label/delivery-area-label';
import { DeliveryAreaTitlePipe } from '../delivery-area-title-pipe';

/** Delivery area for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-delivery-area-card',
  imports: [
    Card,
    CardLink,
    DeliveryAreaHighlight,
    DeliveryAreaLabel,
    DeliveryAreaTitlePipe,
    Icon,
    MarketLink,
  ],
  templateUrl: './delivery-area-card.html',
  styleUrl: './delivery-area-card.scss',
})
export class DeliveryAreaCard {
  readonly deliveryArea = input.required<DeliveryArea>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
