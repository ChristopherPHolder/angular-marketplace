import { Component, input, signal } from '@angular/core';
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

/** Everything about one sync run beside a list, in groups that fold. */
@Component({
  selector: 'entity-sync-run-detail-panel',
  imports: [DatePipe, NumberPipe, SyncRunTitlePipe, TextPipe],
  templateUrl: './sync-run-detail-panel.html',
  styleUrl: './sync-run-detail-panel.scss',
})
export class SyncRunDetailPanel {
  readonly syncRun = input.required<SyncRun>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SYNC_RUN_DIRECTION_OPTIONS = SYNC_RUN_DIRECTION_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.syncRun().id);
    this.copied.set(true);
  }
}
