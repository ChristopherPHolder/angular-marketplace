import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { CourseProgressRepository } from '@marketplace/entities/course-progress/data-access';
import {
  CourseProgress,
  CourseProgressDraft,
  COURSE_PROGRESS_KIND,
} from '@marketplace/entities/course-progress/model';
import { courseProgressMother } from './course-progress.mother';

/** Keeps progress in courses in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class CourseProgressRepositoryFake extends KindRepositoryFake<
  CourseProgress,
  CourseProgressDraft
> {
  readonly kind = COURSE_PROGRESS_KIND;
  protected readonly mother = courseProgressMother;
}

export function provideCourseProgressRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CourseProgressRepositoryFake,
    {
      provide: CourseProgressRepository,
      useExisting: CourseProgressRepositoryFake,
    },
  ]);
}
