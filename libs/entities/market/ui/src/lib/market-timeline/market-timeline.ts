import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketTitlePipe } from '../market-title-pipe';

/** Markets in the order of last published, month by month. */
@Component({
  selector: 'entity-market-timeline',
  imports: [DatePipe, MarketLink, MarketTitlePipe, NumberPipe, TextPipe],
  templateUrl: './market-timeline.html',
  styleUrl: './market-timeline.scss',
})
export class MarketTimeline {
  readonly markets = input.required<readonly Market[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.markets()
      .filter((one) => one.publishedAt)
      .sort((a, b) => (a.publishedAt ?? '').localeCompare(b.publishedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Market[]>();
    for (const one of dated) {
      const month = (one.publishedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
