import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  SHIPMENT_STATUSES,
  Shipment,
  shipmentOption,
  shipmentTitle,
} from '@marketplace/entities/shipment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-shipment-row',
  imports: [Badge, CardLink, DatePipe, Icon, MarketLink, TextPipe],
  templateUrl: './shipment-row.html',
  styleUrl: './shipment-row.scss',
})
export class ShipmentRow {
  readonly shipment = input.required<Shipment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => shipmentTitle(this.shipment()));
  protected readonly status = computed(() =>
    shipmentOption(SHIPMENT_STATUSES, this.shipment().status),
  );
}
