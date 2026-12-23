import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Rating } from '@marketplace/design-system/rating';
import {
  COURSE_LEVEL_OPTIONS,
  Course,
  courseOption,
} from '@marketplace/entities/course/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseLabel } from '../course-label/course-label';
import { CourseTitlePipe } from '../course-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-course-row',
  imports: [
    Badge,
    CardLink,
    CourseLabel,
    CourseTitlePipe,
    Image,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    Rating,
    TextPipe,
  ],
  templateUrl: './course-row.html',
  styleUrl: './course-row.scss',
})
export class CourseRow {
  readonly course = input.required<Course>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly levelOption = computed(() =>
    courseOption(COURSE_LEVEL_OPTIONS, this.course().level),
  );
}
