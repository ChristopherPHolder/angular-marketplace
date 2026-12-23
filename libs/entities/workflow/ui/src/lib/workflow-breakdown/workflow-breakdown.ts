import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  WORKFLOW_KIND_OPTIONS,
  WORKFLOW_STATUSES,
  WORKFLOW_TEAM_OPTIONS,
  Workflow,
} from '@marketplace/entities/workflow/model';

/** How many workflows there are of each kind and what they add up to. */
@Component({
  selector: 'entity-workflow-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './workflow-breakdown.html',
  styleUrl: './workflow-breakdown.scss',
})
export class WorkflowBreakdown {
  readonly workflows = input.required<readonly Workflow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind' | 'team'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? WORKFLOW_STATUSES
        : by === 'kind'
          ? WORKFLOW_KIND_OPTIONS
          : WORKFLOW_TEAM_OPTIONS;
    const all = this.workflows();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.limitPerHour ?? 0), 0),
      };
    });
  });
}
