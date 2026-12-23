import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierPriceTitlePipe } from '../supplier-price-title-pipe';

/** Supplier prices on a calendar, one month at a time, by valid until. */
@Component({
  selector: 'entity-supplier-price-month',
  imports: [DatePipe, MarketLink, NumberPipe, SupplierPriceTitlePipe, TextPipe],
  templateUrl: './supplier-price-month.html',
  styleUrl: './supplier-price-month.scss',
})
export class SupplierPriceMonth {
  readonly supplierPrices = input.required<readonly SupplierPrice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  /** How many months from the first one that has something. */
  private readonly offset = signal(0);
  private readonly start = computed(() => {
    const dates = this.supplierPrices().flatMap((one) =>
      one.validUntil ? [one.validUntil] : [],
    );
    return dates.sort().at(-1) ?? '2026-01-01';
  });
  protected readonly first = computed(() => {
    const [year, month] = this.start().split('-').map(Number);
    return new Date(Date.UTC(year, month - 1 + this.offset(), 1)).toISOString();
  });
  protected readonly days = computed(() => {
    const first = new Date(this.first());
    const month = first.getUTCMonth();
    const from = Date.UTC(
      first.getUTCFullYear(),
      month,
      1 - ((first.getUTCDay() + 6) % 7),
    );
    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(from + index * 86_400_000);
      const key = day.toISOString().slice(0, 10);
      return {
        key,
        number: day.getUTCDate(),
        isInMonth: day.getUTCMonth() === month,
        all: this.supplierPrices().filter((one) =>
          one.validUntil?.startsWith(key),
        ),
      };
    });
  });
  protected readonly inMonth = computed(() =>
    this.days().reduce(
      (count, day) => count + (day.isInMonth ? day.all.length : 0),
      0,
    ),
  );

  protected turn(months: number): void {
    this.offset.update((offset) => offset + months);
  }
}
