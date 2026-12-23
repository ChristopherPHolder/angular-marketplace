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
import { Budget } from '@marketplace/entities/budget/model';
import {
  BudgetRepositoryFake,
  budgetMother,
  provideBudgetRepositoryFake,
} from '@marketplace/entities/budget/testing';
import { Project } from '@marketplace/entities/project/model';
import {
  ProjectRepositoryFake,
  projectMother,
  provideProjectRepositoryFake,
} from '@marketplace/entities/project/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ProjectBudgetsSeed {
  readonly budgets?: readonly Budget[];
  readonly projects?: readonly Project[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideProjectBudgetsFakes({ budgets: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(BudgetRepositoryFake).refuse(500)`.
 */
export function provideProjectBudgetsFakes(
  seed: ProjectBudgetsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'projects.project-budgets.view',
        'projects.project-budgets.manage',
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
    provideBudgetRepositoryFake(),
    provideProjectRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(BudgetRepositoryFake).setBudgets(
        seed.budgets ?? budgetMother.list(5),
      );
      inject(ProjectRepositoryFake).setProjects(
        seed.projects ?? projectMother.list(5),
      );
    }),
  ]);
}
