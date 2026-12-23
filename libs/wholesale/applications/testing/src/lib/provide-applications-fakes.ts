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
import { Company } from '@marketplace/entities/company/model';
import {
  CompanyRepositoryFake,
  companyMother,
  provideCompanyRepositoryFake,
} from '@marketplace/entities/company/testing';
import { Form } from '@marketplace/entities/form/model';
import {
  FormRepositoryFake,
  formMother,
  provideFormRepositoryFake,
} from '@marketplace/entities/form/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ApplicationsSeed {
  readonly forms?: readonly Form[];
  readonly companies?: readonly Company[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideApplicationsFakes({ forms: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(FormRepositoryFake).refuse(500)`.
 */
export function provideApplicationsFakes(
  seed: ApplicationsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'wholesale.applications.view',
        'wholesale.applications.manage',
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
    provideCompanyRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(FormRepositoryFake).setForms(seed.forms ?? formMother.list(5));
      inject(CompanyRepositoryFake).setCompanies(
        seed.companies ?? companyMother.list(5),
      );
    }),
  ]);
}
