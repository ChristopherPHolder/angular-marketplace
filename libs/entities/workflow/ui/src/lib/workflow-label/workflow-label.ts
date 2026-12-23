import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  WORKFLOW_STATUSES,
  Workflow,
  workflowOption,
} from '@marketplace/entities/workflow/model';

/** Where it stands, in a word and a color: draft, on, paused, archived. */
@Component({
  selector: 'entity-workflow-label',
  imports: [Badge, TextPipe],
  templateUrl: './workflow-label.html',
  styleUrl: './workflow-label.scss',
})
export class WorkflowLabel {
  readonly workflow = input.required<Workflow>();

  protected readonly status = computed(() =>
    workflowOption(WORKFLOW_STATUSES, this.workflow().status),
  );
}
