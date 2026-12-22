import { Component, input } from '@angular/core';

import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Shipment } from '@marketplace/entities/shipment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-shipment-tile',
  imports: [CardLink, Icon, MarketLink, ShipmentTitlePipe],
  templateUrl: './shipment-tile.html',
  styleUrl: './shipment-tile.scss',
})
export class ShipmentTile {
  readonly shipment = input.required<Shipment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
