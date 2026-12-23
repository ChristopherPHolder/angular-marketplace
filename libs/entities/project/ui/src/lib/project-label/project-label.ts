import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PROJECT_STATUSES,
  Project,
  projectOption,
} from '@marketplace/entities/project/model';

/** Where it stands, in a word and a color: planned, under way, on hold, done, cancelled. */
@Component({
  selector: 'entity-project-label',
  imports: [Badge, TextPipe],
  templateUrl: './project-label.html',
  styleUrl: './project-label.scss',
})
export class ProjectLabel {
  readonly project = input.required<Project>();

  protected readonly status = computed(() =>
    projectOption(PROJECT_STATUSES, this.project().status),
  );
}
