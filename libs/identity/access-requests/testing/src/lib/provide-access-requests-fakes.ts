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
import { Role } from '@marketplace/entities/role/model';
import {
  RoleRepositoryFake,
  provideRoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';
import { Task } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AccessRequestsSeed {
  readonly tasks?: readonly Task[];
  readonly roles?: readonly Role[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAccessRequestsFakes({ tasks: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(TaskRepositoryFake).refuse(500)`.
 */
export function provideAccessRequestsFakes(
  seed: AccessRequestsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'identity.access-requests.view',
        'identity.access-requests.manage',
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
    provideTaskRepositoryFake(),
    provideRoleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(TaskRepositoryFake).setTasks(seed.tasks ?? taskMother.list(5));
      inject(RoleRepositoryFake).setRoles(seed.roles ?? roleMother.list(5));
    }),
  ]);
}
