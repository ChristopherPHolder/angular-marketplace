import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Store } from '@marketplace/entities/store/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoreTitlePipe } from '../store-title-pipe';

/** Stores in the order of open since, month by month. */
@Component({
  selector: 'entity-store-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, StoreTitlePipe, TextPipe],
  templateUrl: './store-timeline.html',
  styleUrl: './store-timeline.scss',
})
export class StoreTimeline {
  readonly stores = input.required<readonly Store[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.stores()
      .filter((one) => one.openedAt)
      .sort((a, b) => (a.openedAt ?? '').localeCompare(b.openedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Store[]>();
    for (const one of dated) {
      const month = (one.openedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
