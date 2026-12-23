import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SHIPMENT_DIRECTION_OPTIONS,
  Shipment,
} from '@marketplace/entities/shipment/model';

import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** All deliveries as one table for paper, with sums below. */
@Component({
  selector: 'entity-shipment-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, ShipmentTitlePipe, TextPipe],
  templateUrl: './shipment-list-sheet.html',
  styleUrl: './shipment-list-sheet.scss',
})
export class ShipmentListSheet {
  readonly shipments = input.required<readonly Shipment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.shipments();
    return {
      cost: all.reduce((total, one) => total + (one.cost?.amount ?? 0), 0),
      weight: all.reduce((total, one) => total + (one.weight ?? 0), 0),
      parcels: all.reduce((total, one) => total + (one.parcels ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.shipments().find((one) => one.cost)?.cost?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SHIPMENT_DIRECTION_OPTIONS = SHIPMENT_DIRECTION_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
