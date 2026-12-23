import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ORDER_DELIVERY_MODE_OPTIONS,
  Order,
} from '@marketplace/entities/order/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { OrderTitlePipe } from '../order-title-pipe';

/** Up to four orders next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-order-comparison',
  imports: [DatePipe, MarketLink, MoneyPipe, OrderTitlePipe, TextPipe],
  templateUrl: './order-comparison.html',
  styleUrl: './order-comparison.scss',
})
export class OrderComparison {
  readonly orders = input.required<readonly Order[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.orders()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.orders().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    subtotal: [...this.compared()].sort(
      (a, b) => (b.subtotal?.amount ?? 0) - (a.subtotal?.amount ?? 0),
    )[0]?.id,
    delivery: [...this.compared()].sort(
      (a, b) => (b.delivery?.amount ?? 0) - (a.delivery?.amount ?? 0),
    )[0]?.id,
    tax: [...this.compared()].sort(
      (a, b) => (b.tax?.amount ?? 0) - (a.tax?.amount ?? 0),
    )[0]?.id,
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

  protected differs(field: keyof Order): boolean {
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
  protected readonly ORDER_DELIVERY_MODE_OPTIONS = ORDER_DELIVERY_MODE_OPTIONS;
}
