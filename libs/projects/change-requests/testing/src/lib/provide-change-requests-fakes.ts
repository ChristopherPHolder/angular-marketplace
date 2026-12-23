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
import { Form } from '@marketplace/entities/form/model';
import {
  FormRepositoryFake,
  formMother,
  provideFormRepositoryFake,
} from '@marketplace/entities/form/testing';
import { Project } from '@marketplace/entities/project/model';
import {
  ProjectRepositoryFake,
  projectMother,
  provideProjectRepositoryFake,
} from '@marketplace/entities/project/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ChangeRequestsSeed {
  readonly forms?: readonly Form[];
  readonly projects?: readonly Project[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideChangeRequestsFakes({ forms: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(FormRepositoryFake).refuse(500)`.
 */
export function provideChangeRequestsFakes(
  seed: ChangeRequestsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'projects.change-requests.view',
        'projects.change-requests.manage',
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
    provideFormRepositoryFake(),
    provideProjectRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(FormRepositoryFake).setForms(seed.forms ?? formMother.list(5));
      inject(ProjectRepositoryFake).setProjects(
        seed.projects ?? projectMother.list(5),
      );
    }),
  ]);
}
