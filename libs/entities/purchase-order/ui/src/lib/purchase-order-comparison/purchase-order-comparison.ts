import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** Up to four purchase orders next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-purchase-order-comparison',
  imports: [DatePipe, MarketLink, MoneyPipe, PurchaseOrderTitlePipe, TextPipe],
  templateUrl: './purchase-order-comparison.html',
  styleUrl: './purchase-order-comparison.scss',
})
export class PurchaseOrderComparison {
  readonly purchaseOrders = input.required<readonly PurchaseOrder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.purchaseOrders()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.purchaseOrders().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    total: [...this.compared()].sort(
      (a, b) => (b.total?.amount ?? 0) - (a.total?.amount ?? 0),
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

  protected differs(field: keyof PurchaseOrder): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
