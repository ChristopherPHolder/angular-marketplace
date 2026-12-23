import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  PROJECT_STATUSES,
  Project,
  nextProjectStatuses,
} from '@marketplace/entities/project/model';

/** Every status one project can have, where it is now and what may come next. */
@Component({
  selector: 'entity-project-flow',
  imports: [TextPipe],
  templateUrl: './project-flow.html',
  styleUrl: './project-flow.scss',
})
export class ProjectFlow {
  readonly project = input.required<Project>();

  protected readonly looking = linkedSignal(() => this.project().status);
  protected readonly steps = computed(() => {
    const next = nextProjectStatuses(this.project());
    return PROJECT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.project().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextProjectStatuses({
      ...this.project(),
      status: this.looking(),
    });
    return PROJECT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
