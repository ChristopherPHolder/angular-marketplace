import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PriceList } from '@marketplace/entities/price-list/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PriceListTitlePipe } from '../price-list-title-pipe';

/** Price lists in the order of valid from, month by month. */
@Component({
  selector: 'entity-price-list-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, PriceListTitlePipe, TextPipe],
  templateUrl: './price-list-timeline.html',
  styleUrl: './price-list-timeline.scss',
})
export class PriceListTimeline {
  readonly priceLists = input.required<readonly PriceList[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.priceLists()
      .filter((one) => one.validFrom)
      .sort((a, b) => (a.validFrom ?? '').localeCompare(b.validFrom ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, PriceList[]>();
    for (const one of dated) {
      const month = (one.validFrom ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
