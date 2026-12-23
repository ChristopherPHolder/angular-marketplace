import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** Deliveries in the order of sent, month by month. */
@Component({
  selector: 'entity-shipment-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    ShipmentTitlePipe,
    TextPipe,
  ],
  templateUrl: './shipment-timeline.html',
  styleUrl: './shipment-timeline.scss',
})
export class ShipmentTimeline {
  readonly shipments = input.required<readonly Shipment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.shipments()
      .filter((one) => one.sentAt)
      .sort((a, b) => (a.sentAt ?? '').localeCompare(b.sentAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Shipment[]>();
    for (const one of dated) {
      const month = (one.sentAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SHIPMENT_DIRECTION_OPTIONS = SHIPMENT_DIRECTION_OPTIONS;
}
