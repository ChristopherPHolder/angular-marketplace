import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Till } from '@marketplace/entities/till/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TillTitlePipe } from '../till-title-pipe';

/** Tills in the order of opened, month by month. */
@Component({
  selector: 'entity-till-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    TillTitlePipe,
  ],
  templateUrl: './till-timeline.html',
  styleUrl: './till-timeline.scss',
})
export class TillTimeline {
  readonly tills = input.required<readonly Till[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.tills()
      .filter((one) => one.openedAt)
      .sort((a, b) => (a.openedAt ?? '').localeCompare(b.openedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Till[]>();
    for (const one of dated) {
      const month = (one.openedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
