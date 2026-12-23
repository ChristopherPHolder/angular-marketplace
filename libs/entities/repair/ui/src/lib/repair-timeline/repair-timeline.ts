import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Repair } from '@marketplace/entities/repair/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RepairTitlePipe } from '../repair-title-pipe';

/** Repairs in the order of promised for, month by month. */
@Component({
  selector: 'entity-repair-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    RepairTitlePipe,
    TextPipe,
  ],
  templateUrl: './repair-timeline.html',
  styleUrl: './repair-timeline.scss',
})
export class RepairTimeline {
  readonly repairs = input.required<readonly Repair[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.repairs()
      .filter((one) => one.promisedAt)
      .sort((a, b) => (a.promisedAt ?? '').localeCompare(b.promisedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Repair[]>();
    for (const one of dated) {
      const month = (one.promisedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
