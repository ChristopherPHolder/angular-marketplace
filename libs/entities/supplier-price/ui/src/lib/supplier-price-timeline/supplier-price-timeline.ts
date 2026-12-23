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

/** Supplier prices in the order of valid until, month by month. */
@Component({
  selector: 'entity-supplier-price-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    SupplierPriceTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-price-timeline.html',
  styleUrl: './supplier-price-timeline.scss',
})
export class SupplierPriceTimeline {
  readonly supplierPrices = input.required<readonly SupplierPrice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.supplierPrices()
      .filter((one) => one.validUntil)
      .sort((a, b) => (a.validUntil ?? '').localeCompare(b.validUntil ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, SupplierPrice[]>();
    for (const one of dated) {
      const month = (one.validUntil ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
