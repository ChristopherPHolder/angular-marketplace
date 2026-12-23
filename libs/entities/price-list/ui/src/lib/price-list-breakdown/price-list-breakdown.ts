import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  PRICE_LIST_STATUSES,
  PriceList,
} from '@marketplace/entities/price-list/model';

/** How many price lists there are of each kind and what they add up to. */
@Component({
  selector: 'entity-price-list-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './price-list-breakdown.html',
  styleUrl: './price-list-breakdown.scss',
})
export class PriceListBreakdown {
  readonly priceLists = input.required<readonly PriceList[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      PRICE_LIST_STATUSES;
    const all = this.priceLists();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.discount ?? 0), 0),
      };
    });
  });
}
