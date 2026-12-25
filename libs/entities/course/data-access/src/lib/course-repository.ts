import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Course,
  CourseDraft,
  COURSE_KIND,
} from '@marketplace/entities/course/model';

/** The courses of the current market, from our own backend. */
@Service()
export class CourseRepository extends KindRepository<Course, CourseDraft> {
  readonly kind = COURSE_KIND;
}
