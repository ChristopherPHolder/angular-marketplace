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
import { Invoice } from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  invoiceMother,
  provideInvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { provideLedgerAccountRepositoryFake } from '@marketplace/entities/ledger-account/testing';
import { provideLedgerEntryRepositoryFake } from '@marketplace/entities/ledger-entry/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BankMatchingSeed {
  readonly bankTransactions?: readonly BankTransaction[];
  readonly invoices?: readonly Invoice[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBankMatchingFakes({ bankTransactions: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(BankTransactionRepositoryFake).refuse(500)`.
 */
export function provideBankMatchingFakes(
  seed: BankMatchingSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'finance.bank-matching.view',
        'finance.bank-matching.manage',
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
    provideInvoiceRepositoryFake(),
    provideLedgerEntryRepositoryFake(),
    provideLedgerAccountRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(BankTransactionRepositoryFake).setBankTransactions(
        seed.bankTransactions ?? bankTransactionMother.list(5),
      );
      inject(InvoiceRepositoryFake).setInvoices(
        seed.invoices ?? invoiceMother.list(5),
      );
    }),
  ]);
}
