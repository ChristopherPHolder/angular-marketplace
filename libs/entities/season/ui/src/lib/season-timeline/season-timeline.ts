import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SeasonTitlePipe } from '../season-title-pipe';

/** Season tickets in the order of sold from, month by month. */
@Component({
  selector: 'entity-season-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, SeasonTitlePipe, TextPipe],
  templateUrl: './season-timeline.html',
  styleUrl: './season-timeline.scss',
})
export class SeasonTimeline {
  readonly seasons = input.required<readonly Season[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.seasons()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Season[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
