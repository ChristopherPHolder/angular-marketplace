import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { WorkflowRun } from '@marketplace/entities/workflow-run/model';

import { WorkflowRunTitlePipe } from '../workflow-run-title-pipe';

/** What happened to one run and what is still ahead, from its dates. */
@Component({
  selector: 'entity-workflow-run-activity',
  imports: [DatePipe, NumberPipe, TextPipe, WorkflowRunTitlePipe],
  templateUrl: './workflow-run-activity.html',
  styleUrl: './workflow-run-activity.scss',
})
export class WorkflowRunActivity {
  readonly workflowRun = input.required<WorkflowRun>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Started', at: this.workflowRun().startedAt },
      { label: 'Goes on', at: this.workflowRun().resumeAt },
      { label: 'Finished', at: this.workflowRun().finishedAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
