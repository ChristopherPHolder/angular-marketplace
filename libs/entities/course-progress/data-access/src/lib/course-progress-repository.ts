import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  CourseProgress,
  CourseProgressDraft,
  COURSE_PROGRESS_KIND,
} from '@marketplace/entities/course-progress/model';

/** The progress in courses of the current market, from our own backend. */
@Service()
export class CourseProgressRepository extends KindRepository<
  CourseProgress,
  CourseProgressDraft
> {
  readonly kind = COURSE_PROGRESS_KIND;
}
