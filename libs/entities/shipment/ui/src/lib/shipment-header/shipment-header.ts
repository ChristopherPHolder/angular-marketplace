import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  SHIPMENT_STATUSES,
  Shipment,
  shipmentOption,
  shipmentTitle,
} from '@marketplace/entities/shipment/model';

import { ShipmentHighlight } from '../shipment-highlight/shipment-highlight';

/** The top of a page about one delivery. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-shipment-header',
  imports: [Badge, DatePipe, Icon, ShipmentHighlight, TextPipe],
  templateUrl: './shipment-header.html',
  styleUrl: './shipment-header.scss',
})
export class ShipmentHeader {
  readonly shipment = input.required<Shipment>();

  protected readonly title = computed(() => shipmentTitle(this.shipment()));
  protected readonly status = computed(() =>
    shipmentOption(SHIPMENT_STATUSES, this.shipment().status),
  );
}
