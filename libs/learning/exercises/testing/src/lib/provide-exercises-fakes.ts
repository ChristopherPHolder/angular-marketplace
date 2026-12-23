import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { CourseProgress } from '@marketplace/entities/course-progress/model';
import {
  CourseProgressRepositoryFake,
  courseProgressMother,
  provideCourseProgressRepositoryFake,
} from '@marketplace/entities/course-progress/testing';
import { Course } from '@marketplace/entities/course/model';
import {
  CourseRepositoryFake,
  courseMother,
  provideCourseRepositoryFake,
} from '@marketplace/entities/course/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ExercisesSeed {
  readonly courses?: readonly Course[];
  readonly courseProgresses?: readonly CourseProgress[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideExercisesFakes({ courseProgresses: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CourseRepositoryFake).refuse(500)`.
 */
export function provideExercisesFakes(
  seed: ExercisesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideCourseRepositoryFake(),
    provideCourseProgressRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CourseRepositoryFake).setCourses(
        seed.courses ?? courseMother.list(5),
      );
      inject(CourseProgressRepositoryFake).setCourseProgresses(
        seed.courseProgresses ?? courseProgressMother.list(5),
      );
    }),
  ]);
}
