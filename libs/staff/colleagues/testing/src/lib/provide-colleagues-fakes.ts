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
import { Shift } from '@marketplace/entities/shift/model';
import {
  ShiftRepositoryFake,
  provideShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ColleaguesSeed {
  readonly users?: readonly User[];
  readonly shifts?: readonly Shift[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideColleaguesFakes({ users: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(UserRepositoryFake).refuse(500)`.
 */
export function provideColleaguesFakes(
  seed: ColleaguesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['staff.colleagues.view', 'staff.colleagues.manage'],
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
    provideShiftRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(UserRepositoryFake).setUsers(seed.users ?? userMother.list(5));
      inject(ShiftRepositoryFake).setShifts(seed.shifts ?? shiftMother.list(5));
    }),
  ]);
}
