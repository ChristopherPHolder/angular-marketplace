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

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AccountsSeed {
  readonly ledgerAccounts?: readonly LedgerAccount[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAccountsFakes({ ledgerAccounts: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(LedgerAccountRepositoryFake).refuse(500)`.
 */
export function provideAccountsFakes(
  seed: AccountsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['finance.accounts.view', 'finance.accounts.manage'],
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
    provideLedgerAccountRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(LedgerAccountRepositoryFake).setLedgerAccounts(
        seed.ledgerAccounts ?? ledgerAccountMother.list(5),
      );
    }),
  ]);
}
