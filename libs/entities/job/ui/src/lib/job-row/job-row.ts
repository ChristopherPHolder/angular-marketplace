import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  JOB_KIND_OPTIONS,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
  Job,
  jobOption,
} from '@marketplace/entities/job/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobLabel } from '../job-label/job-label';
import { JobTitlePipe } from '../job-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-job-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    JobLabel,
    JobTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './job-row.html',
  styleUrl: './job-row.scss',
})
export class JobRow {
  readonly job = input.required<Job>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly teamOption = computed(() =>
    jobOption(JOB_TEAM_OPTIONS, this.job().team),
  );
  protected readonly workplaceOption = computed(() =>
    jobOption(JOB_WORKPLACE_OPTIONS, this.job().workplace),
  );
  protected readonly kindOption = computed(() =>
    jobOption(JOB_KIND_OPTIONS, this.job().kind),
  );
}
