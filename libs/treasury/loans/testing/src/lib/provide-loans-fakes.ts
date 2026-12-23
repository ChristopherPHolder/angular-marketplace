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
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LoansSeed {
  readonly contracts?: readonly Contract[];
  readonly ledgerEntries?: readonly LedgerEntry[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLoansFakes({ contracts: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ContractRepositoryFake).refuse(500)`.
 */
export function provideLoansFakes(seed: LoansSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['treasury.loans.view', 'treasury.loans.manage'],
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
    provideLedgerEntryRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ContractRepositoryFake).setContracts(
        seed.contracts ?? contractMother.list(5),
      );
      inject(LedgerEntryRepositoryFake).setLedgerEntries(
        seed.ledgerEntries ?? ledgerEntryMother.list(5),
      );
    }),
  ]);
}
