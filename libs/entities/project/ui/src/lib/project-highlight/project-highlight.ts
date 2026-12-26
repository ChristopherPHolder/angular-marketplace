import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Project } from '@marketplace/entities/project/model';

/** What people look for in a project. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-project-highlight',
  imports: [Progress, TextPipe],
  templateUrl: './project-highlight.html',
})
export class ProjectHighlight {
  readonly project = input.required<Project>();
}
