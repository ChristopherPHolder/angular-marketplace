import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MetricSource } from '@marketplace/entities/metric/contract';
import { selectMetrics } from '@marketplace/entities/metric/model';
import {
  DataWarehouseConnection,
  toOwnId,
} from '@marketplace/sources/data-warehouse/connection';
import { toMetric } from './to-metric';

/** Numbers from the data warehouse. What was counted can only be read. */
export function createDataWarehouseMetricSource(
  market: MarketConfiguration,
  connection: DataWarehouseConnection,
): MetricSource {
  const account = connection.account(market);
  return {
    cannot: ['create', 'change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectMetrics((await account.all('metrics')).map(toMetric), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('metrics', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toMetric);
    },
    create: () => refuse('make'),
    change: () => refuse('change'),
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} numbers in the data warehouse from here`,
  );
}
