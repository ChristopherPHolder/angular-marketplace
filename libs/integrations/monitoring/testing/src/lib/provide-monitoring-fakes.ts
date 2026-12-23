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
import { Incident } from '@marketplace/entities/incident/model';
import {
  IncidentRepositoryFake,
  incidentMother,
  provideIncidentRepositoryFake,
} from '@marketplace/entities/incident/testing';
import { Metric } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface MonitoringSeed {
  readonly incidents?: readonly Incident[];
  readonly metrics?: readonly Metric[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideMonitoringFakes({ incidents: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(IncidentRepositoryFake).refuse(500)`.
 */
export function provideMonitoringFakes(
  seed: MonitoringSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'integrations.monitoring.view',
        'integrations.monitoring.manage',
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
    provideIncidentRepositoryFake(),
    provideMetricRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(IncidentRepositoryFake).setIncidents(
        seed.incidents ?? incidentMother.list(5),
      );
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
    }),
  ]);
}
