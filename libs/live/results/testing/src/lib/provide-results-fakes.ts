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
import { LiveShow } from '@marketplace/entities/live-show/model';
import {
  LiveShowRepositoryFake,
  liveShowMother,
  provideLiveShowRepositoryFake,
} from '@marketplace/entities/live-show/testing';
import { Metric } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ResultsSeed {
  readonly liveShows?: readonly LiveShow[];
  readonly metrics?: readonly Metric[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideResultsFakes({ metrics: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(LiveShowRepositoryFake).refuse(500)`.
 */
export function provideResultsFakes(
  seed: ResultsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['live.results.view', 'live.results.manage'],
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
    provideLiveShowRepositoryFake(),
    provideMetricRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(LiveShowRepositoryFake).setLiveShows(
        seed.liveShows ?? liveShowMother.list(5),
      );
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
    }),
  ]);
}
