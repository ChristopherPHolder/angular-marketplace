import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  JOB_APPLICATION_STATUSES,
  JobApplication,
  jobApplicationOption,
} from '@marketplace/entities/job-application/model';

/** Where it stands, in a word and a color: new, being read, interview, offer made, hired, said no, changed their mind. */
@Component({
  selector: 'entity-job-application-label',
  imports: [Badge, TextPipe],
  templateUrl: './job-application-label.html',
  styleUrl: './job-application-label.scss',
})
export class JobApplicationLabel {
  readonly jobApplication = input.required<JobApplication>();

  protected readonly status = computed(() =>
    jobApplicationOption(
      JOB_APPLICATION_STATUSES,
      this.jobApplication().status,
    ),
  );
}
