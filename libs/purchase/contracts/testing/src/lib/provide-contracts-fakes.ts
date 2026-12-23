import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { MyContract } from '@marketplace/purchase/contracts/util';

/**
 * Somebody signed in, their orders, and the contract of each:
 * `providers: [provideContractsFakes([contractMother.build()])]`. Ask the fakes
 * for more, such as `TestBed.inject(ApiClientFake).fail('GET', …)`.
 */
export function provideContractsFakes(
  contracts: readonly MyContract[] = [],
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels', language: 'en' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideApiClientFake(),
    provideOrderRepositoryFake(),
    provideEnvironmentInitializer(() => {
      const api = inject(ApiClientFake);
      inject(OrderRepositoryFake).setOrders(
        contracts.map(({ id, number }) =>
          orderMother.build({ id, number, buyerId: 'demo:1' }),
        ),
      );
      for (const contract of contracts) {
        api.onGet(
          `markets/wheels/areas/purchase/contracts/${contract.id}`,
          contract,
        );
      }
    }),
  ]);
}
