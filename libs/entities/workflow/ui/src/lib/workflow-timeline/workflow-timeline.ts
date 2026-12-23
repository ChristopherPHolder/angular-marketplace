import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  WORKFLOW_KIND_OPTIONS,
  WORKFLOW_TEAM_OPTIONS,
  Workflow,
} from '@marketplace/entities/workflow/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WorkflowTitlePipe } from '../workflow-title-pipe';

/** Workflows in the order of last run, month by month. */
@Component({
  selector: 'entity-workflow-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, WorkflowTitlePipe],
  templateUrl: './workflow-timeline.html',
  styleUrl: './workflow-timeline.scss',
})
export class WorkflowTimeline {
  readonly workflows = input.required<readonly Workflow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.workflows()
      .filter((one) => one.lastRunAt)
      .sort((a, b) => (a.lastRunAt ?? '').localeCompare(b.lastRunAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Workflow[]>();
    for (const one of dated) {
      const month = (one.lastRunAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly WORKFLOW_KIND_OPTIONS = WORKFLOW_KIND_OPTIONS;
  protected readonly WORKFLOW_TEAM_OPTIONS = WORKFLOW_TEAM_OPTIONS;
}
