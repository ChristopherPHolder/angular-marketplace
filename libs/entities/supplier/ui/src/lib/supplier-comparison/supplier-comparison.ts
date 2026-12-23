import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierTitlePipe } from '../supplier-title-pipe';

/** Up to four suppliers next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-supplier-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    SupplierTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-comparison.html',
  styleUrl: './supplier-comparison.scss',
})
export class SupplierComparison {
  readonly suppliers = input.required<readonly Supplier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.suppliers()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.suppliers().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    minimumOrder: [...this.compared()].sort(
      (a, b) => (b.minimumOrder?.amount ?? 0) - (a.minimumOrder?.amount ?? 0),
    )[0]?.id,
    deliveryDays: [...this.compared()].sort(
      (a, b) => (b.deliveryDays ?? 0) - (a.deliveryDays ?? 0),
    )[0]?.id,
    paymentDays: [...this.compared()].sort(
      (a, b) => (b.paymentDays ?? 0) - (a.paymentDays ?? 0),
    )[0]?.id,
    onTime: [...this.compared()].sort(
      (a, b) => (b.onTime ?? 0) - (a.onTime ?? 0),
    )[0]?.id,
    faulty: [...this.compared()].sort(
      (a, b) => (b.faulty ?? 0) - (a.faulty ?? 0),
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

  protected differs(field: keyof Supplier): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
