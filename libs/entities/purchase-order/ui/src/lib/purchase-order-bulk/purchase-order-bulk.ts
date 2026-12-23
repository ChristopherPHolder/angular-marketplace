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
  PURCHASE_ORDER_STATUSES,
  PurchaseOrder,
  nextPurchaseOrderStatuses,
} from '@marketplace/entities/purchase-order/model';

import { PurchaseOrderLabel } from '../purchase-order-label/purchase-order-label';
import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** Tick several purchase orders to take them out as a table or move them on together. */
@Component({
  selector: 'entity-purchase-order-bulk',
  imports: [NumberPipe, PurchaseOrderLabel, PurchaseOrderTitlePipe, TextPipe],
  templateUrl: './purchase-order-bulk.html',
  styleUrl: './purchase-order-bulk.scss',
})
export class PurchaseOrderBulk {
  readonly purchaseOrders = input.required<readonly PurchaseOrder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: PurchaseOrder['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.purchaseOrders().filter(({ id }) =>
      this.chosen().has(id),
    );
    return PURCHASE_ORDER_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextPurchaseOrderStatuses(one).includes(value)),
    );
  });

  protected move(status: PurchaseOrder['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.purchaseOrders().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'total',
      'expectedAt',
      'createdAt',
      'receivedAt',
      'number',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.purchaseOrders()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
