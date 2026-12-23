import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { CourseProgress } from '@marketplace/entities/course-progress/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseProgressHighlight } from '../course-progress-highlight/course-progress-highlight';
import { CourseProgressLabel } from '../course-progress-label/course-progress-label';
import { CourseProgressTitlePipe } from '../course-progress-title-pipe';

/** Progress in a course for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-course-progress-card',
  imports: [
    Card,
    CardLink,
    CourseProgressHighlight,
    CourseProgressLabel,
    CourseProgressTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './course-progress-card.html',
  styleUrl: './course-progress-card.scss',
})
export class CourseProgressCard {
  readonly courseProgress = input.required<CourseProgress>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
