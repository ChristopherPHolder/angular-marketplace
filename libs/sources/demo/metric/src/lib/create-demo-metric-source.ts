import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Metric,
  METRIC_KIND,
  MetricDraft,
} from '@marketplace/entities/metric/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeMetrics } from './make-metrics';

/** Numbers that live in memory. What people change stays until the server stops. */
export function createDemoMetricSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Metric, MetricDraft> {
  const demo = connection.market(market);

  const settle = (item: Metric): Metric => item;
  const table = demo.tableOf(METRIC_KIND, makeMetrics, settle);

  return demoSource<Metric, MetricDraft, Metric>({
    kind: METRIC_KIND,
    table,
    begin: (draft, id, now) => ({ measuredAt: now, ...draft, id }),
    settle,
  });
}
