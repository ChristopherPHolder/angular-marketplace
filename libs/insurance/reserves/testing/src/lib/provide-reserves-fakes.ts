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
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ReservesSeed {
  readonly ledgerEntries?: readonly LedgerEntry[];
  readonly claims?: readonly Claim[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideReservesFakes({ ledgerEntries: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(LedgerEntryRepositoryFake).refuse(500)`.
 */
export function provideReservesFakes(
  seed: ReservesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['insurance.reserves.view', 'insurance.reserves.manage'],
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
    provideClaimRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(LedgerEntryRepositoryFake).setLedgerEntries(
        seed.ledgerEntries ?? ledgerEntryMother.list(5),
      );
      inject(ClaimRepositoryFake).setClaims(seed.claims ?? claimMother.list(5));
    }),
  ]);
}
