import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Article } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  articleMother,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { Metric } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ResponsibilitySeed {
  readonly metrics?: readonly Metric[];
  readonly articles?: readonly Article[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideResponsibilityFakes({ metrics: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MetricRepositoryFake).refuse(500)`.
 */
export function provideResponsibilityFakes(
  seed: ResponsibilitySeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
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
    provideMetricRepositoryFake(),
    provideArticleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
      inject(ArticleRepositoryFake).setArticles(
        seed.articles ?? articleMother.list(5),
      );
    }),
  ]);
}
