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
import { Document } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
  provideDocumentRepositoryFake,
} from '@marketplace/entities/document/testing';
import { provideLedgerAccountRepositoryFake } from '@marketplace/entities/ledger-account/testing';
import { provideLedgerEntryRepositoryFake } from '@marketplace/entities/ledger-entry/testing';
import { Metric } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface TaxReturnsSeed {
  readonly documents?: readonly Document[];
  readonly metrics?: readonly Metric[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideTaxReturnsFakes({ documents: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(DocumentRepositoryFake).refuse(500)`.
 */
export function provideTaxReturnsFakes(
  seed: TaxReturnsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['finance.tax-returns.view', 'finance.tax-returns.manage'],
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
    provideDocumentRepositoryFake(),
    provideMetricRepositoryFake(),
    provideLedgerEntryRepositoryFake(),
    provideLedgerAccountRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(DocumentRepositoryFake).setDocuments(
        seed.documents ?? documentMother.list(5),
      );
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
    }),
  ]);
}
