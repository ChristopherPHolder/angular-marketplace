import { Effect } from 'effect';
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
    findPlaces({ text, language, near }) {
      const wanted = text.trim();
      if (!wanted) return Effect.succeed([]);
      return Effect.map(
        account.geocode(wanted, language, near && toPosition(near)),
        (found) => found.map(toFoundPlace),
      );
    },
    nameOf: ({ language, coordinates }) =>
      Effect.map(
        account.reverse(toPosition(coordinates), language),
        ([closest]) =>
          // It is still about the point somebody chose, not about the middle of the street.
          closest && { ...toFoundPlace(closest), coordinates },
      ),
    shapesIn: ({ bounds: { west, south, east, north } }) =>
      Effect.map(account.ground([west, south, east, north]), (found) =>
        found.map(toMapShape),
      ),
  };
}
