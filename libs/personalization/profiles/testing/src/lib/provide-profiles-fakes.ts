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
import { Segment } from '@marketplace/entities/segment/model';
import {
  SegmentRepositoryFake,
  provideSegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ProfilesSeed {
  readonly users?: readonly User[];
  readonly segments?: readonly Segment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideProfilesFakes({ users: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(UserRepositoryFake).refuse(500)`.
 */
export function provideProfilesFakes(
  seed: ProfilesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'personalization.profiles.view',
        'personalization.profiles.manage',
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
    provideUserRepositoryFake(),
    provideSegmentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(UserRepositoryFake).setUsers(seed.users ?? userMother.list(5));
      inject(SegmentRepositoryFake).setSegments(
        seed.segments ?? segmentMother.list(5),
      );
    }),
  ]);
}
