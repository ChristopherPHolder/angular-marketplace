import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MapSource } from '@marketplace/core/maps/contract';
import {
  MapProviderConnection,
  toPosition,
} from '@marketplace/sources/map-provider/connection';
import { toFoundPlace, toMapShape } from './to-map-shape';

/** Places and maps from the map provider. */
export function createMapProviderMapsSource(
  market: MarketConfiguration,
  connection: MapProviderConnection,
): MapSource {
  const account = connection.account(market);
  return {
    async findPlaces({ text, language, near }) {
      const wanted = text.trim();
      if (!wanted) return [];
      const found = await account.geocode(
        wanted,
        language,
        near && toPosition(near),
      );
      return found.map(toFoundPlace);
    },
    async nameOf({ language, coordinates }) {
      const [closest] = await account.reverse(
        toPosition(coordinates),
        language,
      );
      // It is still about the point somebody chose, not about the middle of the street.
      return closest && { ...toFoundPlace(closest), coordinates };
    },
    async shapesIn({ bounds: { west, south, east, north } }) {
      return (await account.ground([west, south, east, north])).map(toMapShape);
    },
  };
}
