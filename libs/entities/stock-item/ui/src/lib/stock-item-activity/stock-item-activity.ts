import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { StockItem } from '@marketplace/entities/stock-item/model';

import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** What happened to one stock item and what is still ahead, from its dates. */
@Component({
  selector: 'entity-stock-item-activity',
  imports: [DatePipe, NumberPipe, StockItemTitlePipe, TextPipe],
  templateUrl: './stock-item-activity.html',
  styleUrl: './stock-item-activity.scss',
})
export class StockItemActivity {
  readonly stockItem = input.required<StockItem>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Best before', at: this.stockItem().bestBefore },
      { label: 'Last counted', at: this.stockItem().countedAt },
      { label: 'Updated', at: this.stockItem().updatedAt },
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
