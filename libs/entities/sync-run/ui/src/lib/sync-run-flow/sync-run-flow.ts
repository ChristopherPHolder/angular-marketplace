import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  SYNC_RUN_STATUSES,
  SyncRun,
  nextSyncRunStatuses,
} from '@marketplace/entities/sync-run/model';

/** Every status one sync run can have, where it is now and what may come next. */
@Component({
  selector: 'entity-sync-run-flow',
  imports: [TextPipe],
  templateUrl: './sync-run-flow.html',
  styleUrl: './sync-run-flow.scss',
})
export class SyncRunFlow {
  readonly syncRun = input.required<SyncRun>();

  protected readonly looking = linkedSignal(() => this.syncRun().status);
  protected readonly steps = computed(() => {
    const next = nextSyncRunStatuses(this.syncRun());
    return SYNC_RUN_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.syncRun().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextSyncRunStatuses({
      ...this.syncRun(),
      status: this.looking(),
    });
    return SYNC_RUN_STATUSES.filter(({ value }) => next.includes(value));
  });
}
