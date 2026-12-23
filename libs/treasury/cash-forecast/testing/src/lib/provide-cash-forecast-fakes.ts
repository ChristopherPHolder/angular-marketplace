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
import { Plan } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  planMother,
  providePlanRepositoryFake,
} from '@marketplace/entities/plan/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CashForecastSeed {
  readonly plans?: readonly Plan[];
  readonly ledgerEntries?: readonly LedgerEntry[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCashForecastFakes({ plans: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PlanRepositoryFake).refuse(500)`.
 */
export function provideCashForecastFakes(
  seed: CashForecastSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'treasury.cash-forecast.view',
        'treasury.cash-forecast.manage',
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
    providePlanRepositoryFake(),
    provideLedgerEntryRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PlanRepositoryFake).setPlans(seed.plans ?? planMother.list(5));
      inject(LedgerEntryRepositoryFake).setLedgerEntries(
        seed.ledgerEntries ?? ledgerEntryMother.list(5),
      );
    }),
  ]);
}
