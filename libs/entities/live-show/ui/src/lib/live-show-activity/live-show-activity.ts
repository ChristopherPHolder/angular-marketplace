import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';

import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** What happened to one live show and what is still ahead, from its dates. */
@Component({
  selector: 'entity-live-show-activity',
  imports: [DatePipe, LiveShowTitlePipe, NumberPipe, TextPipe],
  templateUrl: './live-show-activity.html',
  styleUrl: './live-show-activity.scss',
})
export class LiveShowActivity {
  readonly liveShow = input.required<LiveShow>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Starts', at: this.liveShow().startsAt }]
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
