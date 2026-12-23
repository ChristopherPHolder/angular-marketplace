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
import { Role } from '@marketplace/entities/role/model';
import {
  RoleRepositoryFake,
  provideRoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface QueuesSeed {
  readonly cases?: readonly Case[];
  readonly roles?: readonly Role[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideQueuesFakes({ roles: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CaseRepositoryFake).refuse(500)`.
 */
export function provideQueuesFakes(
  seed: QueuesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['helpdesk.queues.view', 'helpdesk.queues.manage'],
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
    provideRoleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CaseRepositoryFake).setCases(seed.cases ?? caseMother.list(5));
      inject(RoleRepositoryFake).setRoles(seed.roles ?? roleMother.list(5));
    }),
  ]);
}
