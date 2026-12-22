import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import {
  Shipment,
  lastShipmentEvent,
  shipmentProgress,
} from '@marketplace/entities/shipment/model';

/** What people look for in a delivery. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-shipment-highlight',
  imports: [DatePipe, Progress, TextPipe],
  templateUrl: './shipment-highlight.html',
  styleUrl: './shipment-highlight.scss',
})
export class ShipmentHighlight {
  readonly shipment = input.required<Shipment>();

  protected readonly progress = computed(() =>
    shipmentProgress(this.shipment()),
  );
  protected readonly last = computed(() => lastShipmentEvent(this.shipment()));
}
