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
import { LedgerAccount } from '@marketplace/entities/ledger-account/model';
import {
  LedgerAccountRepositoryFake,
  ledgerAccountMother,
  provideLedgerAccountRepositoryFake,
} from '@marketplace/entities/ledger-account/testing';
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LedgerSeed {
  readonly ledgerEntries?: readonly LedgerEntry[];
  readonly ledgerAccounts?: readonly LedgerAccount[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLedgerFakes({ ledgerEntries: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(LedgerEntryRepositoryFake).refuse(500)`.
 */
export function provideLedgerFakes(
  seed: LedgerSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['finance.ledger.view', 'finance.ledger.manage'],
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
    provideLedgerAccountRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(LedgerEntryRepositoryFake).setLedgerEntries(
        seed.ledgerEntries ?? ledgerEntryMother.list(5),
      );
      inject(LedgerAccountRepositoryFake).setLedgerAccounts(
        seed.ledgerAccounts ?? ledgerAccountMother.list(5),
      );
    }),
  ]);
}
