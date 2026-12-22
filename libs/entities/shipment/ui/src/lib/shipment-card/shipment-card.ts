import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Shipment } from '@marketplace/entities/shipment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShipmentHighlight } from '../shipment-highlight/shipment-highlight';
import { ShipmentLabel } from '../shipment-label/shipment-label';
import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** Delivery for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-shipment-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    ShipmentHighlight,
    ShipmentLabel,
    ShipmentTitlePipe,
    TextPipe,
  ],
  templateUrl: './shipment-card.html',
  styleUrl: './shipment-card.scss',
})
export class ShipmentCard {
  readonly shipment = input.required<Shipment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
