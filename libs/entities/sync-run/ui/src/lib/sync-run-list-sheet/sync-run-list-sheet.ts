import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SyncRun,
} from '@marketplace/entities/sync-run/model';

import { SyncRunTitlePipe } from '../sync-run-title-pipe';

/** All sync runs as one table for paper, with sums below. */
@Component({
  selector: 'entity-sync-run-list-sheet',
  imports: [DatePipe, NumberPipe, SyncRunTitlePipe, TextPipe],
  templateUrl: './sync-run-list-sheet.html',
  styleUrl: './sync-run-list-sheet.scss',
})
export class SyncRunListSheet {
  readonly syncRuns = input.required<readonly SyncRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.syncRuns();
    return {
      read: all.reduce((total, one) => total + (one.read ?? 0), 0),
      changed: all.reduce((total, one) => total + (one.changed ?? 0), 0),
      failed: all.reduce((total, one) => total + (one.failed ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SYNC_RUN_DIRECTION_OPTIONS = SYNC_RUN_DIRECTION_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
