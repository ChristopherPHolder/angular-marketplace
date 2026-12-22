import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SHIPMENT_DIRECTION_OPTIONS,
  Shipment,
  shipmentOption,
} from '@marketplace/entities/shipment/model';

import { ShipmentLabel } from '../shipment-label/shipment-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-shipment-summary',
  imports: [Badge, DatePipe, MoneyPipe, NumberPipe, ShipmentLabel, TextPipe],
  templateUrl: './shipment-summary.html',
  styleUrl: './shipment-summary.scss',
})
export class ShipmentSummary {
  readonly shipment = input.required<Shipment>();

  protected readonly directionOption = computed(() =>
    shipmentOption(SHIPMENT_DIRECTION_OPTIONS, this.shipment().direction),
  );
}
