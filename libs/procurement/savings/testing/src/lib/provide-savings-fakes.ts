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
import { Metric } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SavingsSeed {
  readonly metrics?: readonly Metric[];
  readonly contracts?: readonly Contract[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSavingsFakes({ contracts: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MetricRepositoryFake).refuse(500)`.
 */
export function provideSavingsFakes(
  seed: SavingsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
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
    provideMetricRepositoryFake(),
    provideContractRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
      inject(ContractRepositoryFake).setContracts(
        seed.contracts ?? contractMother.list(5),
      );
    }),
  ]);
}
