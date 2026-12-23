import { Pipe, PipeTransform } from '@angular/core';
import {
  WorkflowRun,
  workflowRunTitle,
} from '@marketplace/entities/workflow-run/model';

/** What it is called: `{{ workflowRun | workflowRunTitle }}`. Nothing while there is none. */
@Pipe({ name: 'workflowRunTitle' })
export class WorkflowRunTitlePipe implements PipeTransform {
  transform(workflowRun: WorkflowRun | null | undefined): string {
    return workflowRun ? workflowRunTitle(workflowRun) : '';
  }
}
