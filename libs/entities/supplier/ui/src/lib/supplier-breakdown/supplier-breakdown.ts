import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SUPPLIER_STATUSES,
  Supplier,
} from '@marketplace/entities/supplier/model';

/** How many suppliers there are of each kind and what they add up to. */
@Component({
  selector: 'entity-supplier-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './supplier-breakdown.html',
  styleUrl: './supplier-breakdown.scss',
})
export class SupplierBreakdown {
  readonly suppliers = input.required<readonly Supplier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      SUPPLIER_STATUSES;
    const all = this.suppliers();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.minimumOrder?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.suppliers().find((one) => one.minimumOrder)?.minimumOrder
        ?.currency ?? 'EUR',
  );
}
