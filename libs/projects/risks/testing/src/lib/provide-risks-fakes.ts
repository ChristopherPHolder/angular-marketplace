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
import { Project } from '@marketplace/entities/project/model';
import {
  ProjectRepositoryFake,
  projectMother,
  provideProjectRepositoryFake,
} from '@marketplace/entities/project/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RisksSeed {
  readonly cases?: readonly Case[];
  readonly projects?: readonly Project[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRisksFakes({ cases: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CaseRepositoryFake).refuse(500)`.
 */
export function provideRisksFakes(seed: RisksSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['projects.risks.view', 'projects.risks.manage'],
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
    provideCaseRepositoryFake(),
    provideProjectRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CaseRepositoryFake).setCases(seed.cases ?? caseMother.list(5));
      inject(ProjectRepositoryFake).setProjects(
        seed.projects ?? projectMother.list(5),
      );
    }),
  ]);
}
