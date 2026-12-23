import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierPriceTitlePipe } from '../supplier-price-title-pipe';

/** Up to four supplier prices next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-supplier-price-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    SupplierPriceTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-price-comparison.html',
  styleUrl: './supplier-price-comparison.scss',
})
export class SupplierPriceComparison {
  readonly supplierPrices = input.required<readonly SupplierPrice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.supplierPrices()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.supplierPrices().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    price: [...this.compared()].sort(
      (a, b) => (b.price?.amount ?? 0) - (a.price?.amount ?? 0),
    )[0]?.id,
    minimumQuantity: [...this.compared()].sort(
      (a, b) => (b.minimumQuantity ?? 0) - (a.minimumQuantity ?? 0),
    )[0]?.id,
    deliveryDays: [...this.compared()].sort(
      (a, b) => (b.deliveryDays ?? 0) - (a.deliveryDays ?? 0),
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

  protected differs(field: keyof SupplierPrice): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
