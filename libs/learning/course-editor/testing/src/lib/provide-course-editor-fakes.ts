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
import { Course } from '@marketplace/entities/course/model';
import {
  CourseRepositoryFake,
  courseMother,
  provideCourseRepositoryFake,
} from '@marketplace/entities/course/testing';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CourseEditorSeed {
  readonly courses?: readonly Course[];
  readonly mediaAssets?: readonly MediaAsset[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCourseEditorFakes({ courses: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CourseRepositoryFake).refuse(500)`.
 */
export function provideCourseEditorFakes(
  seed: CourseEditorSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'learning.course-editor.view',
        'learning.course-editor.manage',
      ],
    }),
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
    provideMediaAssetRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CourseRepositoryFake).setCourses(
        seed.courses ?? courseMother.list(5),
      );
      inject(MediaAssetRepositoryFake).setMediaAssets(
        seed.mediaAssets ?? mediaAssetMother.list(5),
      );
    }),
  ]);
}
