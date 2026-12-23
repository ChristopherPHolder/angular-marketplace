import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { SyncRun } from '@marketplace/entities/sync-run/model';

/** What people look for in a sync run. Every larger view has it in it. */
@Component({
  selector: 'entity-sync-run-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './sync-run-highlight.html',
  styleUrl: './sync-run-highlight.scss',
})
export class SyncRunHighlight {
  readonly syncRun = input.required<SyncRun>();
}
