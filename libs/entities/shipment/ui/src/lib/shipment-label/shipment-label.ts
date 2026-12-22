import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SHIPMENT_STATUSES,
  Shipment,
  shipmentOption,
} from '@marketplace/entities/shipment/model';

/** Where it stands, in a word and a color: being prepared, on its way, delayed, arrives today, delivered, sent back, lost, cancelled. */
@Component({
  selector: 'entity-shipment-label',
  imports: [Badge, TextPipe],
  templateUrl: './shipment-label.html',
  styleUrl: './shipment-label.scss',
})
export class ShipmentLabel {
  readonly shipment = input.required<Shipment>();

  protected readonly status = computed(() =>
    shipmentOption(SHIPMENT_STATUSES, this.shipment().status),
  );
}
