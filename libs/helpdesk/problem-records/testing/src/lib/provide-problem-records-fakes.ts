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
import { Case } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { Incident } from '@marketplace/entities/incident/model';
import {
  IncidentRepositoryFake,
  incidentMother,
  provideIncidentRepositoryFake,
} from '@marketplace/entities/incident/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ProblemRecordsSeed {
  readonly incidents?: readonly Incident[];
  readonly cases?: readonly Case[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideProblemRecordsFakes({ incidents: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(IncidentRepositoryFake).refuse(500)`.
 */
export function provideProblemRecordsFakes(
  seed: ProblemRecordsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'helpdesk.problem-records.view',
        'helpdesk.problem-records.manage',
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
    provideIncidentRepositoryFake(),
    provideCaseRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(IncidentRepositoryFake).setIncidents(
        seed.incidents ?? incidentMother.list(5),
      );
      inject(CaseRepositoryFake).setCases(seed.cases ?? caseMother.list(5));
    }),
  ]);
}
