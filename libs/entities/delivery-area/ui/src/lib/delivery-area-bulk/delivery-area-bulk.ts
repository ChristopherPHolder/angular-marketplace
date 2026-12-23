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
  DELIVERY_AREA_STATUSES,
  DeliveryArea,
  nextDeliveryAreaStatuses,
} from '@marketplace/entities/delivery-area/model';

import { DeliveryAreaLabel } from '../delivery-area-label/delivery-area-label';
import { DeliveryAreaTitlePipe } from '../delivery-area-title-pipe';

/** Tick several delivery areas to take them out as a table or move them on together. */
@Component({
  selector: 'entity-delivery-area-bulk',
  imports: [DeliveryAreaLabel, DeliveryAreaTitlePipe, NumberPipe, TextPipe],
  templateUrl: './delivery-area-bulk.html',
  styleUrl: './delivery-area-bulk.scss',
})
export class DeliveryAreaBulk {
  readonly deliveryAreas = input.required<readonly DeliveryArea[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: DeliveryArea['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.deliveryAreas().filter(({ id }) =>
      this.chosen().has(id),
    );
    return DELIVERY_AREA_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextDeliveryAreaStatuses(one).includes(value)),
    );
  });

  protected move(status: DeliveryArea['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.deliveryAreas().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'fee',
      'freeFrom',
      'leadDays',
      'sameDay',
      'name',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.deliveryAreas()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
