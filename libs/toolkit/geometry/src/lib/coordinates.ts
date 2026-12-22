export interface Coordinates {
  readonly latitude: number;
  readonly longitude: number;
}

/** What a map shows. `west` is larger than `east` when it crosses the date line. */
export interface Bounds {
  readonly north: number;
  readonly east: number;
  readonly south: number;
  readonly west: number;
}

const EARTH_RADIUS = 6_371_009;
const radians = (degrees: number) => (degrees * Math.PI) / 180;

/** In meters, as the crow flies. Off by at most 0.5%, as the earth isn't a ball. */
export function distanceBetween(from: Coordinates, to: Coordinates): number {
  const latitudes = radians(to.latitude - from.latitude);
  const longitudes = radians(to.longitude - from.longitude);
  const a =
    Math.sin(latitudes / 2) ** 2 +
    Math.cos(radians(from.latitude)) *
      Math.cos(radians(to.latitude)) *
      Math.sin(longitudes / 2) ** 2;
  return 2 * EARTH_RADIUS * Math.asin(Math.min(1, Math.sqrt(a)));
}

/** The smallest bounds with all places in them, or `undefined` without places. */
export function boundsOf(places: readonly Coordinates[]): Bounds | undefined {
  if (!places.length) return undefined;
  const latitudes = places.map(({ latitude }) => latitude);
  const longitudes = places
    .map(({ longitude }) => longitude)
    .sort((one, other) => one - other);

  // Leave out the widest gap between neighbors on the way around the earth.
  // For Fiji that is Africa and America, not the date line.
  let west = longitudes[0];
  let east = longitudes[longitudes.length - 1];
  let widest = west + 360 - east;
  for (let index = 1; index < longitudes.length; index++) {
    const gap = longitudes[index] - longitudes[index - 1];
    if (gap > widest) {
      widest = gap;
      west = longitudes[index];
      east = longitudes[index - 1];
    }
  }
  return {
    north: Math.max(...latitudes),
    east,
    south: Math.min(...latitudes),
    west,
  };
}

/** The bounds around a circle, to search within a distance in meters. */
export function boundsAround(center: Coordinates, distance: number): Bounds {
  const latitudes = (distance / EARTH_RADIUS) * (180 / Math.PI);
  const north = Math.min(center.latitude + latitudes, 90);
  const south = Math.max(center.latitude - latitudes, -90);
  // Close to a pole, the circle goes all the way around.
  if (north === 90 || south === -90) {
    return { north, south, west: -180, east: 180 };
  }
  const ratio =
    Math.sin(distance / EARTH_RADIUS) / Math.cos(radians(center.latitude));
  const longitudes = (Math.asin(Math.min(1, ratio)) * 180) / Math.PI;
  return {
    north,
    east: wrap(center.longitude + longitudes),
    south,
    west: wrap(center.longitude - longitudes),
  };
}

export function isWithin(
  { latitude, longitude }: Coordinates,
  { north, east, south, west }: Bounds,
): boolean {
  const between =
    west <= east
      ? longitude >= west && longitude <= east
      : longitude >= west || longitude <= east;
  return between && latitude >= south && latitude <= north;
}

function wrap(longitude: number): number {
  if (longitude > 180) return longitude - 360;
  return longitude < -180 ? longitude + 360 : longitude;
}
