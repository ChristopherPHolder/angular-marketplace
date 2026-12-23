import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  JOB_STATUSES,
  Job,
  nextJobStatuses,
} from '@marketplace/entities/job/model';

/** Every status one job can have, where it is now and what may come next. */
@Component({
  selector: 'entity-job-flow',
  imports: [TextPipe],
  templateUrl: './job-flow.html',
  styleUrl: './job-flow.scss',
})
export class JobFlow {
  readonly job = input.required<Job>();

  protected readonly looking = linkedSignal(() => this.job().status);
  protected readonly steps = computed(() => {
    const next = nextJobStatuses(this.job());
    return JOB_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.job().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextJobStatuses({ ...this.job(), status: this.looking() });
    return JOB_STATUSES.filter(({ value }) => next.includes(value));
  });
}
