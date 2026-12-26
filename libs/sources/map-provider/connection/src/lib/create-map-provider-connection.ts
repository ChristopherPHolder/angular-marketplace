import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { MapProviderAccount } from './map-provider-account';
import { MapProviderInMemory } from './map-provider-in-memory';

/** Finds places, names points, draws the ground, and keeps saved addresses. */
export type MapProviderConnection = ProviderConnection<MapProviderAccount>;

/** Reaches the map provider. Once per server is enough. */
export function createMapProviderConnection(
  options?: ProviderOptions,
): MapProviderConnection {
  return connectProvider(MapProviderAccount, MapProviderInMemory, options);
}
