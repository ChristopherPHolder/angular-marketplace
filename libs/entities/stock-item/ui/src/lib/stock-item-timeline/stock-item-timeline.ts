import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { StockItem } from '@marketplace/entities/stock-item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** Stock in the order of best before, month by month. */
@Component({
  selector: 'entity-stock-item-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    StockItemTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-item-timeline.html',
  styleUrl: './stock-item-timeline.scss',
})
export class StockItemTimeline {
  readonly stockItems = input.required<readonly StockItem[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.stockItems()
      .filter((one) => one.bestBefore)
      .sort((a, b) => (a.bestBefore ?? '').localeCompare(b.bestBefore ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, StockItem[]>();
    for (const one of dated) {
      const month = (one.bestBefore ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
