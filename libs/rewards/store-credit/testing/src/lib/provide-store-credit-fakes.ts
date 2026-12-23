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
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface StoreCreditSeed {
  readonly ledgerEntries?: readonly LedgerEntry[];
  readonly users?: readonly User[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideStoreCreditFakes({ ledgerEntries: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(LedgerEntryRepositoryFake).refuse(500)`.
 */
export function provideStoreCreditFakes(
  seed: StoreCreditSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['rewards.store-credit.view', 'rewards.store-credit.manage'],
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
    provideUserRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(LedgerEntryRepositoryFake).setLedgerEntries(
        seed.ledgerEntries ?? ledgerEntryMother.list(5),
      );
      inject(UserRepositoryFake).setUsers(seed.users ?? userMother.list(5));
    }),
  ]);
}
