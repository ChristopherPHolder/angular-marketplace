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
import { Category } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  categoryMother,
  provideCategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { Segment } from '@marketplace/entities/segment/model';
import {
  SegmentRepositoryFake,
  provideSegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AffinitiesSeed {
  readonly categories?: readonly Category[];
  readonly segments?: readonly Segment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAffinitiesFakes({ categories: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CategoryRepositoryFake).refuse(500)`.
 */
export function provideAffinitiesFakes(
  seed: AffinitiesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'personalization.affinities.view',
        'personalization.affinities.manage',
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
    provideCategoryRepositoryFake(),
    provideSegmentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CategoryRepositoryFake).setCategories(
        seed.categories ?? categoryMother.list(5),
      );
      inject(SegmentRepositoryFake).setSegments(
        seed.segments ?? segmentMother.list(5),
      );
    }),
  ]);
}
