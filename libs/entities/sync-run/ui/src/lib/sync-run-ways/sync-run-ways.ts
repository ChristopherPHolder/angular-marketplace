import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { SyncRun } from '@marketplace/entities/sync-run/model';

import { SyncRunBoard } from '../sync-run-board/sync-run-board';
import { SyncRunMonth } from '../sync-run-month/sync-run-month';
import { SyncRunTimeline } from '../sync-run-timeline/sync-run-timeline';
import { SyncRunComparison } from '../sync-run-comparison/sync-run-comparison';
import { SyncRunBreakdown } from '../sync-run-breakdown/sync-run-breakdown';
import { SyncRunFigures } from '../sync-run-figures/sync-run-figures';
import { SyncRunListSheet } from '../sync-run-list-sheet/sync-run-list-sheet';
import { SyncRunBulk } from '../sync-run-bulk/sync-run-bulk';

/** The sync runs of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-sync-run-ways',
  imports: [
    SyncRunBoard,
    SyncRunBreakdown,
    SyncRunBulk,
    SyncRunComparison,
    SyncRunFigures,
    SyncRunListSheet,
    SyncRunMonth,
    SyncRunTimeline,
    TextPipe,
  ],
  templateUrl: './sync-run-ways.html',
  styleUrl: './sync-run-ways.scss',
})
export class SyncRunWays {
  readonly syncRuns = input.required<readonly SyncRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: SyncRun['status'];
  }>();

  protected readonly way = signal('list');
}
