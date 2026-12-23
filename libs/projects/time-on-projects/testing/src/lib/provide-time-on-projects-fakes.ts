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
import { Project } from '@marketplace/entities/project/model';
import {
  ProjectRepositoryFake,
  projectMother,
  provideProjectRepositoryFake,
} from '@marketplace/entities/project/testing';
import { TimeEntry } from '@marketplace/entities/time-entry/model';
import {
  TimeEntryRepositoryFake,
  provideTimeEntryRepositoryFake,
  timeEntryMother,
} from '@marketplace/entities/time-entry/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface TimeOnProjectsSeed {
  readonly timeEntries?: readonly TimeEntry[];
  readonly projects?: readonly Project[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideTimeOnProjectsFakes({ timeEntries: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(TimeEntryRepositoryFake).refuse(500)`.
 */
export function provideTimeOnProjectsFakes(
  seed: TimeOnProjectsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'projects.time-on-projects.view',
        'projects.time-on-projects.manage',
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
    provideTimeEntryRepositoryFake(),
    provideProjectRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(TimeEntryRepositoryFake).setTimeEntries(
        seed.timeEntries ?? timeEntryMother.list(5),
      );
      inject(ProjectRepositoryFake).setProjects(
        seed.projects ?? projectMother.list(5),
      );
    }),
  ]);
}
