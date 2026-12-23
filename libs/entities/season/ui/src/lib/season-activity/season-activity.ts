import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';

import { SeasonTitlePipe } from '../season-title-pipe';

/** What happened to one season ticket and what is still ahead, from its dates. */
@Component({
  selector: 'entity-season-activity',
  imports: [DatePipe, NumberPipe, SeasonTitlePipe, TextPipe],
  templateUrl: './season-activity.html',
  styleUrl: './season-activity.scss',
})
export class SeasonActivity {
  readonly season = input.required<Season>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Sold from', at: this.season().startsAt },
      { label: 'Sold until', at: this.season().endsAt },
      { label: 'Keep your seat until', at: this.season().keepSeatUntil },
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
