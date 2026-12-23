import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SUPPLIER_PRICE_STATUSES,
  SupplierPrice,
} from '@marketplace/entities/supplier-price/model';

/** How many supplier prices there are of each kind and what they add up to. */
@Component({
  selector: 'entity-supplier-price-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './supplier-price-breakdown.html',
  styleUrl: './supplier-price-breakdown.scss',
})
export class SupplierPriceBreakdown {
  readonly supplierPrices = input.required<readonly SupplierPrice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      SUPPLIER_PRICE_STATUSES;
    const all = this.supplierPrices();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.supplierPrices().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}
