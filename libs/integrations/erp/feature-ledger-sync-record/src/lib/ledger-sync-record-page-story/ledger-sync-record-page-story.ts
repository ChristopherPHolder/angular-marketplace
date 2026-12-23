import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  SOURCE_CONNECTION_STATUSES,
  SourceConnection,
  SourceConnectionStatus,
} from '@marketplace/entities/source-connection/model';

const WAY: readonly SourceConnectionStatus[] = [
  'setup',
  'connected',
  'failing',
];

/** What there is to know about this connected source. */
@Component({
  selector: 'integrations-ledger-sync-record-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="sourceConnection().status"
    [statuses]="statuses"
    [way]="way"
  /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class LedgerSyncRecordPageStory {
  readonly sourceConnection = input.required<SourceConnection>();

  protected readonly statuses = SOURCE_CONNECTION_STATUSES;
  protected readonly way = WAY;
}
