import { Component, computed, input } from '@angular/core';

import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Shipment, shipmentTitle } from '@marketplace/entities/shipment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-shipment-tile',
  imports: [CardLink, Icon, MarketLink],
  templateUrl: './shipment-tile.html',
  styleUrl: './shipment-tile.scss',
})
export class ShipmentTile {
  readonly shipment = input.required<Shipment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => shipmentTitle(this.shipment()));
}
