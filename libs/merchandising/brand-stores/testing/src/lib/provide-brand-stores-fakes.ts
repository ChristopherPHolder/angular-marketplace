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
import { Collection } from '@marketplace/entities/collection/model';
import {
  CollectionRepositoryFake,
  collectionMother,
  provideCollectionRepositoryFake,
} from '@marketplace/entities/collection/testing';
import { Company } from '@marketplace/entities/company/model';
import {
  CompanyRepositoryFake,
  companyMother,
  provideCompanyRepositoryFake,
} from '@marketplace/entities/company/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BrandStoresSeed {
  readonly companies?: readonly Company[];
  readonly collections?: readonly Collection[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBrandStoresFakes({ companies: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CompanyRepositoryFake).refuse(500)`.
 */
export function provideBrandStoresFakes(
  seed: BrandStoresSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'merchandising.brand-stores.view',
        'merchandising.brand-stores.manage',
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
    provideCompanyRepositoryFake(),
    provideCollectionRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CompanyRepositoryFake).setCompanies(
        seed.companies ?? companyMother.list(5),
      );
      inject(CollectionRepositoryFake).setCollections(
        seed.collections ?? collectionMother.list(5),
      );
    }),
  ]);
}
