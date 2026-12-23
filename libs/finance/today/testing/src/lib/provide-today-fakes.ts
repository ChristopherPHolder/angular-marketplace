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
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface TodaySeed {
  readonly ledgerEntries?: readonly LedgerEntry[];
  readonly bankTransactions?: readonly BankTransaction[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideTodayFakes({ ledgerEntries: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(LedgerEntryRepositoryFake).refuse(500)`.
 */
export function provideTodayFakes(seed: TodaySeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['finance.today.view', 'finance.today.manage'],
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
    provideLedgerEntryRepositoryFake(),
    provideBankTransactionRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(LedgerEntryRepositoryFake).setLedgerEntries(
        seed.ledgerEntries ?? ledgerEntryMother.list(5),
      );
      inject(BankTransactionRepositoryFake).setBankTransactions(
        seed.bankTransactions ?? bankTransactionMother.list(5),
      );
    }),
  ]);
}
