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
import { Task } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PeriodCloseSeed {
  readonly tasks?: readonly Task[];
  readonly ledgerAccounts?: readonly LedgerAccount[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePeriodCloseFakes({ tasks: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(TaskRepositoryFake).refuse(500)`.
 */
export function providePeriodCloseFakes(
  seed: PeriodCloseSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'treasury.period-close.view',
        'treasury.period-close.manage',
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
    provideTaskRepositoryFake(),
    provideLedgerAccountRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(TaskRepositoryFake).setTasks(seed.tasks ?? taskMother.list(5));
      inject(LedgerAccountRepositoryFake).setLedgerAccounts(
        seed.ledgerAccounts ?? ledgerAccountMother.list(5),
      );
    }),
  ]);
}
