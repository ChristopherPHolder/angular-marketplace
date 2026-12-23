import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LotTitlePipe } from '../lot-title-pipe';

/** Lots in the order of closes, month by month. */
@Component({
  selector: 'entity-lot-timeline',
  imports: [
    DatePipe,
    LotTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './lot-timeline.html',
  styleUrl: './lot-timeline.scss',
})
export class LotTimeline {
  readonly lots = input.required<readonly Lot[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.lots()
      .filter((one) => one.closesAt)
      .sort((a, b) => (a.closesAt ?? '').localeCompare(b.closesAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Lot[]>();
    for (const one of dated) {
      const month = (one.closesAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
