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
import { Contract } from '@marketplace/entities/contract/model';
import {
  ContractRepositoryFake,
  contractMother,
  provideContractRepositoryFake,
} from '@marketplace/entities/contract/testing';
import { PriceList } from '@marketplace/entities/price-list/model';
import {
  PriceListRepositoryFake,
  priceListMother,
  providePriceListRepositoryFake,
} from '@marketplace/entities/price-list/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface HomeSeed {
  readonly priceLists?: readonly PriceList[];
  readonly contracts?: readonly Contract[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideHomeFakes({ priceLists: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PriceListRepositoryFake).refuse(500)`.
 */
export function provideHomeFakes(seed: HomeSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'contract-pricing.home.view',
        'contract-pricing.home.manage',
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
    providePriceListRepositoryFake(),
    provideContractRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PriceListRepositoryFake).setPriceLists(
        seed.priceLists ?? priceListMother.list(5),
      );
      inject(ContractRepositoryFake).setContracts(
        seed.contracts ?? contractMother.list(5),
      );
    }),
  ]);
}
