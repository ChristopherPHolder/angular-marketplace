import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Shipment } from '@marketplace/entities/shipment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShipmentLabel } from '../shipment-label/shipment-label';
import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-shipment-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    ShipmentLabel,
    ShipmentTitlePipe,
    TextPipe,
  ],
  templateUrl: './shipment-row.html',
  styleUrl: './shipment-row.scss',
})
export class ShipmentRow {
  readonly shipment = input.required<Shipment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
