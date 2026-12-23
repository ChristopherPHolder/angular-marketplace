import { Component, computed, input } from '@angular/core';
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

import { WorkflowTitlePipe } from '../workflow-title-pipe';

/** All workflows as one table for paper, with sums below. */
@Component({
  selector: 'entity-workflow-list-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, WorkflowTitlePipe],
  templateUrl: './workflow-list-sheet.html',
  styleUrl: './workflow-list-sheet.scss',
})
export class WorkflowListSheet {
  readonly workflows = input.required<readonly Workflow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.workflows();
    return {
      limitPerHour: all.reduce(
        (total, one) => total + (one.limitPerHour ?? 0),
        0,
      ),
      minutesSaved: all.reduce(
        (total, one) => total + (one.minutesSaved ?? 0),
        0,
      ),
      version: all.reduce((total, one) => total + (one.version ?? 0), 0),
      runs: all.reduce((total, one) => total + (one.runs ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly WORKFLOW_KIND_OPTIONS = WORKFLOW_KIND_OPTIONS;
  protected readonly WORKFLOW_TEAM_OPTIONS = WORKFLOW_TEAM_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
