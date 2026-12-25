import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { CourseRepository } from '@marketplace/entities/course/data-access';
import {
  Course,
  CourseDraft,
  COURSE_KIND,
} from '@marketplace/entities/course/model';
import { courseMother } from './course.mother';

/** Keeps courses in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class CourseRepositoryFake extends KindRepositoryFake<
  Course,
  CourseDraft
> {
  readonly kind = COURSE_KIND;
  protected readonly mother = courseMother;
}

export function provideCourseRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CourseRepositoryFake,
    { provide: CourseRepository, useExisting: CourseRepositoryFake },
  ]);
}
