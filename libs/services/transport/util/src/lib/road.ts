import { Coordinates, distanceBetween } from '@marketplace/toolkit/geometry';

/** Roads go around things. About this much longer than a straight line. */
const DETOUR = 1.3;

/** About how far it is by road, in whole kilometers. A client asks a route planner instead. */
export function roadKilometers(from: Coordinates, to: Coordinates): number {
  return Math.max(1, Math.round((distanceBetween(from, to) * DETOUR) / 1000));
}
