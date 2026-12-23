import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Course } from '@marketplace/entities/course/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseTitlePipe } from '../course-title-pipe';

/** The courses by their cover, large enough to recognise. */
@Component({
  selector: 'entity-course-wall',
  imports: [CourseTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './course-wall.html',
  styleUrl: './course-wall.scss',
})
export class CourseWall {
  readonly courses = input.required<readonly Course[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.courses().filter((one) => one.cover),
  );
  protected readonly without = computed(
    () => this.courses().length - this.pictured().length,
  );
}
