import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Shipment, shipmentTitle } from '@marketplace/entities/shipment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-shipment-label',
  imports: [Icon, MarketLink],
  templateUrl: './shipment-label.html',
  styleUrl: './shipment-label.scss',
})
export class ShipmentLabel {
  readonly shipment = input.required<Shipment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => shipmentTitle(this.shipment()));
}
