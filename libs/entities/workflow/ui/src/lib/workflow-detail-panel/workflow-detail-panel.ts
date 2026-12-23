import { Component, input, signal } from '@angular/core';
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

/** Everything about one workflow beside a list, in groups that fold. */
@Component({
  selector: 'entity-workflow-detail-panel',
  imports: [DatePipe, NumberPipe, TextPipe, WorkflowTitlePipe],
  templateUrl: './workflow-detail-panel.html',
  styleUrl: './workflow-detail-panel.scss',
})
export class WorkflowDetailPanel {
  readonly workflow = input.required<Workflow>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly WORKFLOW_KIND_OPTIONS = WORKFLOW_KIND_OPTIONS;
  protected readonly WORKFLOW_TEAM_OPTIONS = WORKFLOW_TEAM_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.workflow().id);
    this.copied.set(true);
  }
}
