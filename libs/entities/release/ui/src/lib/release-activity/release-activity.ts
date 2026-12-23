import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Release } from '@marketplace/entities/release/model';

import { ReleaseTitlePipe } from '../release-title-pipe';

/** What happened to one release and what is still ahead, from its dates. */
@Component({
  selector: 'entity-release-activity',
  imports: [DatePipe, NumberPipe, ReleaseTitlePipe, TextPipe],
  templateUrl: './release-activity.html',
  styleUrl: './release-activity.scss',
})
export class ReleaseActivity {
  readonly release = input.required<Release>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Planned for', at: this.release().plannedAt }]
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
