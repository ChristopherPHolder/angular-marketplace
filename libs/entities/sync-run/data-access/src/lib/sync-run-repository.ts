import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  SyncRun,
  SyncRunDraft,
  SYNC_RUN_KIND,
} from '@marketplace/entities/sync-run/model';

/** The sync runs of the current market, from our own backend. */
@Service()
export class SyncRunRepository extends KindRepository<SyncRun, SyncRunDraft> {
  readonly kind = SYNC_RUN_KIND;
}
