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
import { Quote } from '@marketplace/entities/quote/model';
import {
  QuoteRepositoryFake,
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RenewalsSeed {
  readonly contracts?: readonly Contract[];
  readonly quotes?: readonly Quote[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRenewalsFakes({ contracts: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ContractRepositoryFake).refuse(500)`.
 */
export function provideRenewalsFakes(
  seed: RenewalsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['quoting.renewals.view', 'quoting.renewals.manage'],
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
    provideContractRepositoryFake(),
    provideQuoteRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ContractRepositoryFake).setContracts(
        seed.contracts ?? contractMother.list(5),
      );
      inject(QuoteRepositoryFake).setQuotes(seed.quotes ?? quoteMother.list(5));
    }),
  ]);
}
