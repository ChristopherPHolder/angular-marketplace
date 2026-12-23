import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SYNC_RUN_STATUSES,
  SyncRun,
  syncRunOption,
} from '@marketplace/entities/sync-run/model';

/** Where it stands, in a word and a color: running, succeeded, failed. */
@Component({
  selector: 'entity-sync-run-label',
  imports: [Badge, TextPipe],
  templateUrl: './sync-run-label.html',
  styleUrl: './sync-run-label.scss',
})
export class SyncRunLabel {
  readonly syncRun = input.required<SyncRun>();

  protected readonly status = computed(() =>
    syncRunOption(SYNC_RUN_STATUSES, this.syncRun().status),
  );
}
