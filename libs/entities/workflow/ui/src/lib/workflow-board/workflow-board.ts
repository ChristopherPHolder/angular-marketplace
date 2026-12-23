import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  WORKFLOW_KIND_OPTIONS,
  WORKFLOW_STATUSES,
  WORKFLOW_TEAM_OPTIONS,
  Workflow,
} from '@marketplace/entities/workflow/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WorkflowTitlePipe } from '../workflow-title-pipe';

/** Workflows in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-workflow-board',
  imports: [MarketLink, NumberPipe, TextPipe, WorkflowTitlePipe],
  templateUrl: './workflow-board.html',
  styleUrl: './workflow-board.scss',
})
export class WorkflowBoard {
  readonly workflows = input.required<readonly Workflow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    WORKFLOW_STATUSES.map((status) => {
      const all = this.workflows().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.limitPerHour ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly WORKFLOW_KIND_OPTIONS = WORKFLOW_KIND_OPTIONS;
  protected readonly WORKFLOW_TEAM_OPTIONS = WORKFLOW_TEAM_OPTIONS;
}
