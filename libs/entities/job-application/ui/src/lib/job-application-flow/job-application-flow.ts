import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  JOB_APPLICATION_STATUSES,
  JobApplication,
  nextJobApplicationStatuses,
} from '@marketplace/entities/job-application/model';

/** Every status one applicant can have, where it is now and what may come next. */
@Component({
  selector: 'entity-job-application-flow',
  imports: [TextPipe],
  templateUrl: './job-application-flow.html',
  styleUrl: './job-application-flow.scss',
})
export class JobApplicationFlow {
  readonly jobApplication = input.required<JobApplication>();

  protected readonly looking = linkedSignal(() => this.jobApplication().status);
  protected readonly steps = computed(() => {
    const next = nextJobApplicationStatuses(this.jobApplication());
    return JOB_APPLICATION_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.jobApplication().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextJobApplicationStatuses({
      ...this.jobApplication(),
      status: this.looking(),
    });
    return JOB_APPLICATION_STATUSES.filter(({ value }) => next.includes(value));
  });
}
