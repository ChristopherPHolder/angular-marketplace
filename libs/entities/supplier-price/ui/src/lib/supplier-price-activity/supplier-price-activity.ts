import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SupplierPrice } from '@marketplace/entities/supplier-price/model';

import { SupplierPriceTitlePipe } from '../supplier-price-title-pipe';

/** What happened to one supplier price and what is still ahead, from its dates. */
@Component({
  selector: 'entity-supplier-price-activity',
  imports: [DatePipe, NumberPipe, SupplierPriceTitlePipe, TextPipe],
  templateUrl: './supplier-price-activity.html',
  styleUrl: './supplier-price-activity.scss',
})
export class SupplierPriceActivity {
  readonly supplierPrice = input.required<SupplierPrice>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Valid until', at: this.supplierPrice().validUntil },
      { label: 'Updated', at: this.supplierPrice().updatedAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
