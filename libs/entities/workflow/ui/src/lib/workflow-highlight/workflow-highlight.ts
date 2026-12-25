import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Workflow, hoursSaved } from '@marketplace/entities/workflow/model';

/** What people look for in a workflow. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-workflow-highlight',
  imports: [DatePipe, Icon, NumberPipe, TextPipe],
  templateUrl: './workflow-highlight.html',
})
export class WorkflowHighlight {
  readonly workflow = input.required<Workflow>();

  protected readonly hours = computed(() => hoursSaved(this.workflow()));
}
