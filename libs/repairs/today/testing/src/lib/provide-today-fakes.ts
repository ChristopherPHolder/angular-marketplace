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
import { Repair } from '@marketplace/entities/repair/model';
import {
  RepairRepositoryFake,
  provideRepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import { Task } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface TodaySeed {
  readonly repairs?: readonly Repair[];
  readonly tasks?: readonly Task[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideTodayFakes({ repairs: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RepairRepositoryFake).refuse(500)`.
 */
export function provideTodayFakes(seed: TodaySeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['repairs.today.view', 'repairs.today.manage'],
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
    provideRepairRepositoryFake(),
    provideTaskRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RepairRepositoryFake).setRepairs(
        seed.repairs ?? repairMother.list(5),
      );
      inject(TaskRepositoryFake).setTasks(seed.tasks ?? taskMother.list(5));
    }),
  ]);
}
