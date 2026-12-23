import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { CourseProgress } from '@marketplace/entities/course-progress/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseProgressLabel } from '../course-progress-label/course-progress-label';
import { CourseProgressTitlePipe } from '../course-progress-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-course-progress-row',
  imports: [
    CardLink,
    CourseProgressLabel,
    CourseProgressTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './course-progress-row.html',
  styleUrl: './course-progress-row.scss',
})
export class CourseProgressRow {
  readonly courseProgress = input.required<CourseProgress>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
