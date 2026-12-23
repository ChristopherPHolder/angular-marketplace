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
import { Carrier } from '@marketplace/entities/carrier/model';
import {
  CarrierRepositoryFake,
  carrierMother,
  provideCarrierRepositoryFake,
} from '@marketplace/entities/carrier/testing';
import { Contract } from '@marketplace/entities/contract/model';
import {
  ContractRepositoryFake,
  contractMother,
  provideContractRepositoryFake,
} from '@marketplace/entities/contract/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CarriersSeed {
  readonly carriers?: readonly Carrier[];
  readonly contracts?: readonly Contract[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCarriersFakes({ carriers: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CarrierRepositoryFake).refuse(500)`.
 */
export function provideCarriersFakes(
  seed: CarriersSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'shipping-desk.carriers.view',
        'shipping-desk.carriers.manage',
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
    provideCarrierRepositoryFake(),
    provideContractRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CarrierRepositoryFake).setCarriers(
        seed.carriers ?? carrierMother.list(5),
      );
      inject(ContractRepositoryFake).setContracts(
        seed.contracts ?? contractMother.list(5),
      );
    }),
  ]);
}
