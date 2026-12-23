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
import { provideShiftRepositoryFake } from '@marketplace/entities/shift/testing';
import { TimeEntry } from '@marketplace/entities/time-entry/model';
import {
  TimeEntryRepositoryFake,
  provideTimeEntryRepositoryFake,
  timeEntryMother,
} from '@marketplace/entities/time-entry/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface TimeClockSeed {
  readonly timeEntries?: readonly TimeEntry[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideTimeClockFakes({ timeEntries: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(TimeEntryRepositoryFake).refuse(500)`.
 */
export function provideTimeClockFakes(
  seed: TimeClockSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['staff.time-clock.view', 'staff.time-clock.manage'],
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
    provideTimeEntryRepositoryFake(),
    provideShiftRepositoryFake(),
    provideUserRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(TimeEntryRepositoryFake).setTimeEntries(
        seed.timeEntries ?? timeEntryMother.list(5),
      );
    }),
  ]);
}
