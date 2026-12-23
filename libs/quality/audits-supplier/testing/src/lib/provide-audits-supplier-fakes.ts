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
import { Report } from '@marketplace/entities/report/model';
import {
  ReportRepositoryFake,
  provideReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import { Supplier } from '@marketplace/entities/supplier/model';
import {
  SupplierRepositoryFake,
  provideSupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AuditsSupplierSeed {
  readonly reports?: readonly Report[];
  readonly suppliers?: readonly Supplier[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAuditsSupplierFakes({ reports: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ReportRepositoryFake).refuse(500)`.
 */
export function provideAuditsSupplierFakes(
  seed: AuditsSupplierSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'quality.audits-supplier.view',
        'quality.audits-supplier.manage',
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
    provideReportRepositoryFake(),
    provideSupplierRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ReportRepositoryFake).setReports(
        seed.reports ?? reportMother.list(5),
      );
      inject(SupplierRepositoryFake).setSuppliers(
        seed.suppliers ?? supplierMother.list(5),
      );
    }),
  ]);
}
