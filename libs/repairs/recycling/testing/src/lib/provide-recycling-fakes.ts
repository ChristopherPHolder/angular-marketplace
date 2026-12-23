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
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { Repair } from '@marketplace/entities/repair/model';
import {
  RepairRepositoryFake,
  provideRepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RecyclingSeed {
  readonly repairs?: readonly Repair[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRecyclingFakes({ repairs: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RepairRepositoryFake).refuse(500)`.
 */
export function provideRecyclingFakes(
  seed: RecyclingSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['repairs.recycling.view', 'repairs.recycling.manage'],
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
    provideListingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RepairRepositoryFake).setRepairs(
        seed.repairs ?? repairMother.list(5),
      );
    }),
  ]);
}
