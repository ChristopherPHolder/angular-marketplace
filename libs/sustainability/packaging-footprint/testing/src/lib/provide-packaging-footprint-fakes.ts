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
import { Item } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { Report } from '@marketplace/entities/report/model';
import {
  ReportRepositoryFake,
  provideReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PackagingFootprintSeed {
  readonly items?: readonly Item[];
  readonly reports?: readonly Report[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePackagingFootprintFakes({ reports: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ItemRepositoryFake).refuse(500)`.
 */
export function providePackagingFootprintFakes(
  seed: PackagingFootprintSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'sustainability.packaging-footprint.view',
        'sustainability.packaging-footprint.manage',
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
    provideItemRepositoryFake(),
    provideReportRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ItemRepositoryFake).setItems(seed.items ?? itemMother.list(5));
      inject(ReportRepositoryFake).setReports(
        seed.reports ?? reportMother.list(5),
      );
    }),
  ]);
}
