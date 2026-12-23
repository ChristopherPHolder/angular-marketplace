import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SHIPMENT_STATUSES,
  Shipment,
  nextShipmentStatuses,
} from '@marketplace/entities/shipment/model';

import { ShipmentLabel } from '../shipment-label/shipment-label';
import { ShipmentTitlePipe } from '../shipment-title-pipe';

/** Tick several deliveries to take them out as a table or move them on together. */
@Component({
  selector: 'entity-shipment-bulk',
  imports: [NumberPipe, ShipmentLabel, ShipmentTitlePipe, TextPipe],
  templateUrl: './shipment-bulk.html',
  styleUrl: './shipment-bulk.scss',
})
export class ShipmentBulk {
  readonly shipments = input.required<readonly Shipment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Shipment['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.shipments().filter(({ id }) => this.chosen().has(id));
    return SHIPMENT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextShipmentStatuses(one).includes(value)),
    );
  });

  protected move(status: Shipment['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.shipments().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'direction',
      'cost',
      'sentAt',
      'weight',
      'parcels',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.shipments()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
