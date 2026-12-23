import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Project } from '@marketplace/entities/project/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ProjectLabel } from '../project-label/project-label';
import { ProjectTitlePipe } from '../project-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-project-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    ProjectLabel,
    ProjectTitlePipe,
    TextPipe,
  ],
  templateUrl: './project-row.html',
  styleUrl: './project-row.scss',
})
export class ProjectRow {
  readonly project = input.required<Project>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
