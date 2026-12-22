import type { MetricRow } from './metrics';

/** What can be asked for, by its name in their addresses. */
export interface DataWarehouseRecords {
  readonly metrics: MetricRow;
}
export type DataWarehouseResource = keyof DataWarehouseRecords;
