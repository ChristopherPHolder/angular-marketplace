import { Component, input } from '@angular/core';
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

import { WorkflowLabel } from '../workflow-label/workflow-label';
import { WorkflowTitlePipe } from '../workflow-title-pipe';

/** One workflow on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-workflow-print-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, WorkflowLabel, WorkflowTitlePipe],
  templateUrl: './workflow-print-sheet.html',
  styleUrl: './workflow-print-sheet.scss',
})
export class WorkflowPrintSheet {
  readonly workflow = input.required<Workflow>();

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
