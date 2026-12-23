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
import { Experiment } from '@marketplace/entities/experiment/model';
import {
  ExperimentRepositoryFake,
  experimentMother,
  provideExperimentRepositoryFake,
} from '@marketplace/entities/experiment/testing';
import { Segment } from '@marketplace/entities/segment/model';
import {
  SegmentRepositoryFake,
  provideSegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface HomeSeed {
  readonly segments?: readonly Segment[];
  readonly experiments?: readonly Experiment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideHomeFakes({ segments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SegmentRepositoryFake).refuse(500)`.
 */
export function provideHomeFakes(seed: HomeSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['personalization.home.view', 'personalization.home.manage'],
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
    provideSegmentRepositoryFake(),
    provideExperimentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SegmentRepositoryFake).setSegments(
        seed.segments ?? segmentMother.list(5),
      );
      inject(ExperimentRepositoryFake).setExperiments(
        seed.experiments ?? experimentMother.list(5),
      );
    }),
  ]);
}
