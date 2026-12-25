import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { DataWarehouseAccount } from './data-warehouse-account';
import { DataWarehouseInMemory } from './data-warehouse-in-memory';

/** Counts what happened, over years and across everything a client runs. */
export type DataWarehouseConnection = ProviderConnection<DataWarehouseAccount>;

/** Reaches the data warehouse. Once per server is enough. */
export function createDataWarehouseConnection(
  options?: ProviderOptions,
): DataWarehouseConnection {
  return connectProvider(DataWarehouseAccount, DataWarehouseInMemory, options);
}
