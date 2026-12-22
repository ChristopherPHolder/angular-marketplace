import { Pipe, PipeTransform } from '@angular/core';
import { Workflow, workflowTitle } from '@marketplace/entities/workflow/model';

/** What it is called: `{{ workflow | workflowTitle }}`. Nothing while there is none. */
@Pipe({ name: 'workflowTitle' })
export class WorkflowTitlePipe implements PipeTransform {
  transform(workflow: Workflow | null | undefined): string {
    return workflow ? workflowTitle(workflow) : '';
  }
}
