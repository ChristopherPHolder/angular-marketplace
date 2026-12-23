import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Course } from '@marketplace/entities/course/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseTitlePipe } from '../course-title-pipe';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-course-tile',
  imports: [CardLink, CourseTitlePipe, Image, MarketLink, MoneyPipe],
  templateUrl: './course-tile.html',
  styleUrl: './course-tile.scss',
})
export class CourseTile {
  readonly course = input.required<Course>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
