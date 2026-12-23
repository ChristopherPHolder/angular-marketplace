import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Course } from '@marketplace/entities/course/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseHighlight } from '../course-highlight/course-highlight';
import { CourseLabel } from '../course-label/course-label';
import { CourseTitlePipe } from '../course-title-pipe';

/** Course for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-course-card',
  imports: [
    Card,
    CardLink,
    CourseHighlight,
    CourseLabel,
    CourseTitlePipe,
    DatePipe,
    Image,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss',
})
export class CourseCard {
  readonly course = input.required<Course>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
