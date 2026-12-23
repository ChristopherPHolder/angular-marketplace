import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WorkflowRunTitlePipe } from '../workflow-run-title-pipe';

/** Runs in the order of started, month by month. */
@Component({
  selector: 'entity-workflow-run-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, WorkflowRunTitlePipe],
  templateUrl: './workflow-run-timeline.html',
  styleUrl: './workflow-run-timeline.scss',
})
export class WorkflowRunTimeline {
  readonly workflowRuns = input.required<readonly WorkflowRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.workflowRuns()
      .filter((one) => one.startedAt)
      .sort((a, b) => (a.startedAt ?? '').localeCompare(b.startedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, WorkflowRun[]>();
    for (const one of dated) {
      const month = (one.startedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
