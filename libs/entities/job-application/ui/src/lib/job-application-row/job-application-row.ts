import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JobApplication,
  jobApplicationOption,
} from '@marketplace/entities/job-application/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobApplicationLabel } from '../job-application-label/job-application-label';
import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-job-application-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    JobApplicationLabel,
    JobApplicationTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './job-application-row.html',
  styleUrl: './job-application-row.scss',
})
export class JobApplicationRow {
  readonly jobApplication = input.required<JobApplication>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly sourceOption = computed(() =>
    jobApplicationOption(
      JOB_APPLICATION_SOURCE_OPTIONS,
      this.jobApplication().source,
    ),
  );
}
