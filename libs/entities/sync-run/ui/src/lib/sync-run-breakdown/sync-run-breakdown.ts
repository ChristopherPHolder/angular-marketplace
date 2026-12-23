import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SYNC_RUN_STATUSES,
  SyncRun,
} from '@marketplace/entities/sync-run/model';

/** How many sync runs there are of each kind and what they add up to. */
@Component({
  selector: 'entity-sync-run-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './sync-run-breakdown.html',
  styleUrl: './sync-run-breakdown.scss',
})
export class SyncRunBreakdown {
  readonly syncRuns = input.required<readonly SyncRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'direction'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? SYNC_RUN_STATUSES : SYNC_RUN_DIRECTION_OPTIONS;
    const all = this.syncRuns();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.read ?? 0), 0),
      };
    });
  });
}
