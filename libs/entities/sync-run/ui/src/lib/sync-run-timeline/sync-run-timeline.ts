import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SyncRun,
} from '@marketplace/entities/sync-run/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SyncRunTitlePipe } from '../sync-run-title-pipe';

/** Sync runs in the order of started, month by month. */
@Component({
  selector: 'entity-sync-run-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, SyncRunTitlePipe, TextPipe],
  templateUrl: './sync-run-timeline.html',
  styleUrl: './sync-run-timeline.scss',
})
export class SyncRunTimeline {
  readonly syncRuns = input.required<readonly SyncRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.syncRuns()
      .filter((one) => one.startedAt)
      .sort((a, b) => (a.startedAt ?? '').localeCompare(b.startedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, SyncRun[]>();
    for (const one of dated) {
      const month = (one.startedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SYNC_RUN_DIRECTION_OPTIONS = SYNC_RUN_DIRECTION_OPTIONS;
}
