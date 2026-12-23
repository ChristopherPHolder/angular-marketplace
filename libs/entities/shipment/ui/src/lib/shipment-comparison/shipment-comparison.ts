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

/** Up to four deliveries next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-shipment-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    ShipmentTitlePipe,
    TextPipe,
  ],
  templateUrl: './shipment-comparison.html',
  styleUrl: './shipment-comparison.scss',
})
export class ShipmentComparison {
  readonly shipments = input.required<readonly Shipment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.shipments()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.shipments().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    cost: [...this.compared()].sort(
      (a, b) => (b.cost?.amount ?? 0) - (a.cost?.amount ?? 0),
    )[0]?.id,
    weight: [...this.compared()].sort(
      (a, b) => (b.weight ?? 0) - (a.weight ?? 0),
    )[0]?.id,
    parcels: [...this.compared()].sort(
      (a, b) => (b.parcels ?? 0) - (a.parcels ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Shipment): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SHIPMENT_DIRECTION_OPTIONS = SHIPMENT_DIRECTION_OPTIONS;
}
