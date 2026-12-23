import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { LiveShow } from '@marketplace/entities/live-show/model';
import {
  LiveShowRepositoryFake,
  liveShowMother,
  provideLiveShowRepositoryFake,
} from '@marketplace/entities/live-show/testing';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface HostsSeed {
  readonly users?: readonly User[];
  readonly liveShows?: readonly LiveShow[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideHostsFakes({ users: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(UserRepositoryFake).refuse(500)`.
 */
export function provideHostsFakes(seed: HostsSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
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
    provideLiveShowRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(UserRepositoryFake).setUsers(seed.users ?? userMother.list(5));
      inject(LiveShowRepositoryFake).setLiveShows(
        seed.liveShows ?? liveShowMother.list(5),
      );
    }),
  ]);
}
