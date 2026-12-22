import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { MetricSource } from '@marketplace/entities/metric/contract';
import {
  Metric,
  MetricDraft,
  metricTitle,
  selectMetrics,
} from '@marketplace/entities/metric/model';

import { makeMetrics } from './make-metrics';

/** Numbers that live in memory. What people change stays until the server stops. */
export function createDemoMetricSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): MetricSource {
  const demo = connection.market(market);

  const settle = (item: Metric): Metric => item;
  const table = demo.table<Metric>('metric', metricTitle, (start, chance) =>
    makeMetrics(start, chance).map(settle),
  );

  return demoSource<Metric, MetricDraft, Metric>({
    label: 'number',
    table,
    select: selectMetrics,
    begin: (draft, id) => ({ measuredAt: demo.at(0), ...draft, id }),
    settle,
  });
}
