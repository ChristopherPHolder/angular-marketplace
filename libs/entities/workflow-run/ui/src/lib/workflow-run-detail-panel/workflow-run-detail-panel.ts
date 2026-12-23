import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { WorkflowRun } from '@marketplace/entities/workflow-run/model';

import { WorkflowRunTitlePipe } from '../workflow-run-title-pipe';

/** Everything about one run beside a list, in groups that fold. */
@Component({
  selector: 'entity-workflow-run-detail-panel',
  imports: [DatePipe, NumberPipe, TextPipe, WorkflowRunTitlePipe],
  templateUrl: './workflow-run-detail-panel.html',
  styleUrl: './workflow-run-detail-panel.scss',
})
export class WorkflowRunDetailPanel {
  readonly workflowRun = input.required<WorkflowRun>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.workflowRun().id);
    this.copied.set(true);
  }
}
