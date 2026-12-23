import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SHIPMENT_DIRECTION_OPTIONS,
  SHIPMENT_STATUSES,
  Shipment,
} from '@marketplace/entities/shipment/model';

/** How many deliveries there are of each kind and what they add up to. */
@Component({
  selector: 'entity-shipment-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './shipment-breakdown.html',
  styleUrl: './shipment-breakdown.scss',
})
export class ShipmentBreakdown {
  readonly shipments = input.required<readonly Shipment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'direction'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? SHIPMENT_STATUSES : SHIPMENT_DIRECTION_OPTIONS;
    const all = this.shipments();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.cost?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.shipments().find((one) => one.cost)?.cost?.currency ?? 'EUR',
  );
}
