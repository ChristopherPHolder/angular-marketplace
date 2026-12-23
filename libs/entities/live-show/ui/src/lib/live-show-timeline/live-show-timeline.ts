import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** Live shows in the order of starts, month by month. */
@Component({
  selector: 'entity-live-show-timeline',
  imports: [DatePipe, LiveShowTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './live-show-timeline.html',
  styleUrl: './live-show-timeline.scss',
})
export class LiveShowTimeline {
  readonly liveShows = input.required<readonly LiveShow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.liveShows()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, LiveShow[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
