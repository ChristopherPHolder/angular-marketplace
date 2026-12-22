import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  SHIPMENT_STATUSES,
  Shipment,
  shipmentOption,
  shipmentTitle,
} from '@marketplace/entities/shipment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShipmentHighlight } from '../shipment-highlight/shipment-highlight';

/** Delivery for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-shipment-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    ShipmentHighlight,
    TextPipe,
  ],
  templateUrl: './shipment-card.html',
  styleUrl: './shipment-card.scss',
})
export class ShipmentCard {
  readonly shipment = input.required<Shipment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => shipmentTitle(this.shipment()));
  protected readonly status = computed(() =>
    shipmentOption(SHIPMENT_STATUSES, this.shipment().status),
  );
}
