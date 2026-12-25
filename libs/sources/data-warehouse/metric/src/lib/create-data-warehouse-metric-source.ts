import { readOnlySource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Metric,
  METRIC_KIND,
  MetricDraft,
} from '@marketplace/entities/metric/model';
import {
  DataWarehouseConnection,
  toOwnId,
} from '@marketplace/sources/data-warehouse/connection';
import { toMetric } from './to-metric';

/** Numbers from the data warehouse. What was counted can only be read. */
export function createDataWarehouseMetricSource(
  market: MarketConfiguration,
  connection: DataWarehouseConnection,
): DataSource<Metric, MetricDraft> {
  return readOnlySource({
    kind: METRIC_KIND,
    account: connection.account(market),
    resource: 'metrics',
    toOwnId,
    toOurs: toMetric,
  });
}
