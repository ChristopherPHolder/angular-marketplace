import { ownIds } from '@marketplace/core/sources/util';
import type { Coordinates } from '@marketplace/toolkit/geometry';

/** Longitude first, as in GeoJSON. */
export type Position = readonly [longitude: number, latitude: number];
export const fromPosition = ([longitude, latitude]: Position): Coordinates => ({
  latitude,
  longitude,
});
export const toPosition = ({ latitude, longitude }: Coordinates): Position => [
  longitude,
  latitude,
];

/** Their `812` is `map-provider:812` everywhere else. */
export const { fromOwnId, toOwnId } = ownIds('map-provider');
