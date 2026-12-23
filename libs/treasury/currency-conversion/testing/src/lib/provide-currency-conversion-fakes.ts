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
import { BankTransaction } from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
  provideBankTransactionRepositoryFake,
} from '@marketplace/entities/bank-transaction/testing';
import { Market } from '@marketplace/entities/market/model';
import {
  MarketRepositoryFake,
  marketMother,
  provideMarketRepositoryFake,
} from '@marketplace/entities/market/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CurrencyConversionSeed {
  readonly bankTransactions?: readonly BankTransaction[];
  readonly markets?: readonly Market[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCurrencyConversionFakes({ bankTransactions: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(BankTransactionRepositoryFake).refuse(500)`.
 */
export function provideCurrencyConversionFakes(
  seed: CurrencyConversionSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'treasury.currency-conversion.view',
        'treasury.currency-conversion.manage',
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
    provideBankTransactionRepositoryFake(),
    provideMarketRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(BankTransactionRepositoryFake).setBankTransactions(
        seed.bankTransactions ?? bankTransactionMother.list(5),
      );
      inject(MarketRepositoryFake).setMarkets(
        seed.markets ?? marketMother.list(5),
      );
    }),
  ]);
}
