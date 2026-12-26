import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { SyncRun } from '@marketplace/entities/sync-run/model';
import { SyncRunRepository } from './sync-run-repository';

/** Loads sync runs for a page, and follows what is asked for. */
@Service()
export class SyncRunLoader extends KindLoader<SyncRun> {
  protected readonly repository = inject(SyncRunRepository);
}
