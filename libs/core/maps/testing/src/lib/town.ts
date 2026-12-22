import { MapShape } from '@marketplace/core/maps/util';
import { Coordinates } from '@marketplace/toolkit/geometry';

/** The middle of a town that doesn't exist, in the middle of a real sea. */
export const TOWN: Coordinates = { latitude: 40, longitude: -30 };

/** Its river, park and roads, to have something under the markers. */
export const TOWN_SHAPES: readonly MapShape[] = [
  shape('water', 'Long river', [
    [-60, 14],
    [-25, 9],
    [0, 13],
    [30, 6],
    [60, 10],
    [60, 15],
    [30, 11],
    [0, 18],
    [-25, 14],
    [-60, 19],
  ]),
  shape('park', 'Castle park', [
    [8, -4],
    [21, -3],
    [23, -13],
    [12, -16],
    [6, -10],
  ]),
  shape('road', 'Ring road', [
    [-26, 0],
    [-16, -17],
    [6, -21],
    [28, -14],
    [31, 2],
    [18, 22],
    [-12, 24],
    [-26, 0],
  ]),
  shape('road', 'Main street', [
    [-60, -6],
    [-26, 0],
    [0, 0],
    [31, 2],
    [60, -4],
  ]),
  shape('path', 'Bridge street', [
    [0, 0],
    [2, 12],
    [-2, 24],
    [-4, 40],
  ]),
];

/** In steps of about 100 meters from the middle, east and north. */
function shape(
  kind: MapShape['kind'],
  name: string,
  steps: readonly (readonly [number, number])[],
): MapShape {
  const points = steps.map(([east, north]) => ({
    latitude: TOWN.latitude + north * 0.0009,
    longitude: TOWN.longitude + east * 0.0012,
  }));
  return { kind, name, points };
}
