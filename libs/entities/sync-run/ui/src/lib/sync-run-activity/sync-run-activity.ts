import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SyncRun } from '@marketplace/entities/sync-run/model';

import { SyncRunTitlePipe } from '../sync-run-title-pipe';

/** What happened to one sync run and what is still ahead, from its dates. */
@Component({
  selector: 'entity-sync-run-activity',
  imports: [DatePipe, NumberPipe, SyncRunTitlePipe, TextPipe],
  templateUrl: './sync-run-activity.html',
  styleUrl: './sync-run-activity.scss',
})
export class SyncRunActivity {
  readonly syncRun = input.required<SyncRun>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Started', at: this.syncRun().startedAt },
      { label: 'Finished', at: this.syncRun().finishedAt },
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
