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
import { Task } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BoardsSeed {
  readonly tasks?: readonly Task[];
  readonly projects?: readonly Project[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBoardsFakes({ tasks: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(TaskRepositoryFake).refuse(500)`.
 */
export function provideBoardsFakes(
  seed: BoardsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['projects.boards.view', 'projects.boards.manage'],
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
    provideTaskRepositoryFake(),
    provideProjectRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(TaskRepositoryFake).setTasks(seed.tasks ?? taskMother.list(5));
      inject(ProjectRepositoryFake).setProjects(
        seed.projects ?? projectMother.list(5),
      );
    }),
  ]);
}
