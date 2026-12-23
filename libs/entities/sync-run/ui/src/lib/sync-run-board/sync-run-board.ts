import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SYNC_RUN_STATUSES,
  SyncRun,
} from '@marketplace/entities/sync-run/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SyncRunTitlePipe } from '../sync-run-title-pipe';

/** Sync runs in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-sync-run-board',
  imports: [DatePipe, MarketLink, NumberPipe, SyncRunTitlePipe, TextPipe],
  templateUrl: './sync-run-board.html',
  styleUrl: './sync-run-board.scss',
})
export class SyncRunBoard {
  readonly syncRuns = input.required<readonly SyncRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    SYNC_RUN_STATUSES.map((status) => {
      const all = this.syncRuns().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.read ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SYNC_RUN_DIRECTION_OPTIONS = SYNC_RUN_DIRECTION_OPTIONS;
}
