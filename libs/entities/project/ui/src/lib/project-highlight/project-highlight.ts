import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Project } from '@marketplace/entities/project/model';

/** What people look for in a project. Every larger view has it in it. */
@Component({
  selector: 'entity-project-highlight',
  imports: [Progress, TextPipe],
  templateUrl: './project-highlight.html',
  styleUrl: './project-highlight.scss',
})
export class ProjectHighlight {
  readonly project = input.required<Project>();
}
