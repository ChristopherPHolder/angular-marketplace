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

/** Suppliers in the order of supplier since, month by month. */
@Component({
  selector: 'entity-supplier-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    SupplierTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-timeline.html',
  styleUrl: './supplier-timeline.scss',
})
export class SupplierTimeline {
  readonly suppliers = input.required<readonly Supplier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.suppliers()
      .filter((one) => one.since)
      .sort((a, b) => (a.since ?? '').localeCompare(b.since ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Supplier[]>();
    for (const one of dated) {
      const month = (one.since ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
