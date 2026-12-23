import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { JobApplication } from '@marketplace/entities/job-application/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobApplicationHighlight } from '../job-application-highlight/job-application-highlight';
import { JobApplicationLabel } from '../job-application-label/job-application-label';
import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** Applicant for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-job-application-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    JobApplicationHighlight,
    JobApplicationLabel,
    JobApplicationTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './job-application-card.html',
  styleUrl: './job-application-card.scss',
})
export class JobApplicationCard {
  readonly jobApplication = input.required<JobApplication>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
