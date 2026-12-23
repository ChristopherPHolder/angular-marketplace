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
  ORDER_STATUSES,
  Order,
  nextOrderStatuses,
} from '@marketplace/entities/order/model';

import { OrderLabel } from '../order-label/order-label';
import { OrderTitlePipe } from '../order-title-pipe';

/** Tick several orders to take them out as a table or move them on together. */
@Component({
  selector: 'entity-order-bulk',
  imports: [NumberPipe, OrderLabel, OrderTitlePipe, TextPipe],
  templateUrl: './order-bulk.html',
  styleUrl: './order-bulk.scss',
})
export class OrderBulk {
  readonly orders = input.required<readonly Order[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Order['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.orders().filter(({ id }) => this.chosen().has(id));
    return ORDER_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextOrderStatuses(one).includes(value)),
    );
  });

  protected move(status: Order['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.orders().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'deliveryMode',
      'subtotal',
      'placedAt',
      'delivery',
      'tax',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.orders()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
