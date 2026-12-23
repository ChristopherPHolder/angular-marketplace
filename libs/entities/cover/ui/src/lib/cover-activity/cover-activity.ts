import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';

import { CoverTitlePipe } from '../cover-title-pipe';

/** What happened to one cover and what is still ahead, from its dates. */
@Component({
  selector: 'entity-cover-activity',
  imports: [CoverTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './cover-activity.html',
  styleUrl: './cover-activity.scss',
})
export class CoverActivity {
  readonly cover = input.required<Cover>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'From', at: this.cover().startsAt },
      { label: 'Until', at: this.cover().endsAt },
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
