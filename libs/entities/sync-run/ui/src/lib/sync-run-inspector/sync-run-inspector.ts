import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { SyncRun } from '@marketplace/entities/sync-run/model';

import { SyncRunDetailPanel } from '../sync-run-detail-panel/sync-run-detail-panel';
import { SyncRunPrintSheet } from '../sync-run-print-sheet/sync-run-print-sheet';
import { SyncRunQuickEdit } from '../sync-run-quick-edit/sync-run-quick-edit';
import { SyncRunActivity } from '../sync-run-activity/sync-run-activity';
import { SyncRunFlow } from '../sync-run-flow/sync-run-flow';

/** More ways to look at one sync run. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-sync-run-inspector',
  imports: [
    SyncRunActivity,
    SyncRunDetailPanel,
    SyncRunFlow,
    SyncRunPrintSheet,
    SyncRunQuickEdit,
    TextPipe,
  ],
  templateUrl: './sync-run-inspector.html',
  styleUrl: './sync-run-inspector.scss',
})
export class SyncRunInspector {
  readonly syncRun = input.required<SyncRun>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<SyncRun>>();

  protected readonly way = signal('');
}
