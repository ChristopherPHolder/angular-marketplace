import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  WORKFLOW_RUN_STATUSES,
  WorkflowRun,
} from '@marketplace/entities/workflow-run/model';

/** How many runs there are of each kind and what they add up to. */
@Component({
  selector: 'entity-workflow-run-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './workflow-run-breakdown.html',
  styleUrl: './workflow-run-breakdown.scss',
})
export class WorkflowRunBreakdown {
  readonly workflowRuns = input.required<readonly WorkflowRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      WORKFLOW_RUN_STATUSES;
    const all = this.workflowRuns();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.version ?? 0), 0),
      };
    });
  });
}
