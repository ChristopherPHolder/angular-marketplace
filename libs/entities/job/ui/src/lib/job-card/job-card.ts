import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Job } from '@marketplace/entities/job/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobHighlight } from '../job-highlight/job-highlight';
import { JobLabel } from '../job-label/job-label';
import { JobTitlePipe } from '../job-title-pipe';

/** Job for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-job-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    JobHighlight,
    JobLabel,
    JobTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './job-card.html',
  styleUrl: './job-card.scss',
})
export class JobCard {
  readonly job = input.required<Job>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
