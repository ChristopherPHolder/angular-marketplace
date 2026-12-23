import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SyncRun,
} from '@marketplace/entities/sync-run/model';

import { SyncRunLabel } from '../sync-run-label/sync-run-label';
import { SyncRunTitlePipe } from '../sync-run-title-pipe';

/** One sync run on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-sync-run-print-sheet',
  imports: [DatePipe, NumberPipe, SyncRunLabel, SyncRunTitlePipe, TextPipe],
  templateUrl: './sync-run-print-sheet.html',
  styleUrl: './sync-run-print-sheet.scss',
})
export class SyncRunPrintSheet {
  readonly syncRun = input.required<SyncRun>();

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
