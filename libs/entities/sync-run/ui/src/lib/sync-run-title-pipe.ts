import { Pipe, PipeTransform } from '@angular/core';
import { SyncRun, syncRunTitle } from '@marketplace/entities/sync-run/model';

/** What it is called: `{{ syncRun | syncRunTitle }}`. Nothing while there is none. */
@Pipe({ name: 'syncRunTitle' })
export class SyncRunTitlePipe implements PipeTransform {
  transform(syncRun: SyncRun | null | undefined): string {
    return syncRun ? syncRunTitle(syncRun) : '';
  }
}
