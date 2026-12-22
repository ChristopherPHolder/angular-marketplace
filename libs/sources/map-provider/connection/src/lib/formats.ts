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
export const fromOwnId = (id: string): string => `map-provider:${id}`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string => id.replace(/^map-provider:/, '');

/** Reads their word for something. What the map provider invents later becomes `otherwise`. */
export function ourWord<Ours extends string>(
  theirs: Readonly<Record<Ours, string>>,
  word: string,
  otherwise: Ours,
): Ours {
  return (
    (Object.keys(theirs) as Ours[]).find((ours) => theirs[ours] === word) ??
    otherwise
  );
}
