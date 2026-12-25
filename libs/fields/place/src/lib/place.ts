import { Coordinates } from '@marketplace/toolkit/geometry';
import { buildQuery } from '@marketplace/toolkit/urls';
import {
  finite,
  partsOf,
  readCountryCode,
  textIn,
} from '@marketplace/fields/shared';

/** A town, a region, a neighborhood or a spot on the map: somewhere to go, not where to ring. */
export interface Place {
  readonly name?: string;
  readonly region?: string;
  /** Two letters, such as `AT`. */
  readonly country?: string;
  /** In degrees, always together with the longitude. */
  readonly latitude?: number;
  readonly longitude?: number;
}

/** Whether the market asks for a spot on the map, and not for a town. */
export function isSpot(settings: unknown): boolean {
  return partsOf(settings)['exact'] === true;
}

/** A name alone is enough, and so is a spot on the map. */
export function readPlace(value: unknown): Place | undefined {
  const parts = partsOf(typeof value === 'string' ? { name: value } : value);
  const { name, region, country } = parts;
  const known = textIn(name);
  const point = pointIn(parts);
  if (!known) return point;
  const around = textIn(region);
  const code = readCountryCode(country);
  return {
    name: known,
    ...(around ? { region: around } : {}),
    ...(code ? { country: code } : {}),
    ...point,
  };
}

/** In degrees, south and west are negative. */
export function pointIn(value: unknown): Coordinates | undefined {
  const { latitude, longitude } = partsOf(value);
  const north = finite(latitude);
  const east = finite(longitude);
  return north !== undefined &&
    east !== undefined &&
    Math.abs(north) <= 90 &&
    Math.abs(east) <= 180
    ? { latitude: north, longitude: east }
    : undefined;
}

/**
 * What maps let people copy: "48.2082, 16.3738", "48.2082° N, 16.3738° E" or
 * "48°12'30"N 16°22'26"E".
 */
export function parseCoordinates(text: string): Coordinates | undefined {
  const plain = /^\s*(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)\s*$/.exec(
    text,
  );
  if (plain) {
    return pointIn({
      latitude: Number(plain[1]),
      longitude: Number(plain[2]),
    });
  }
  const angles = Array.from(
    text.matchAll(
      /(\d+(?:\.\d+)?)\s*°\s*(?:(\d+(?:\.\d+)?)\s*['′]\s*)?(?:(\d+(?:\.\d+)?)\s*["″]\s*)?([NSEW])/gi,
    ),
    ([, degrees, minutes = '0', seconds = '0', side]) => ({
      side: side.toUpperCase(),
      angle:
        (Number(degrees) + Number(minutes) / 60 + Number(seconds) / 3600) *
        (/[SW]/i.test(side) ? -1 : 1),
    }),
  );
  const angle = (sides: string) =>
    angles.find(({ side }) => sides.includes(side))?.angle;
  return pointIn({ latitude: angle('NS'), longitude: angle('EW') });
}

/** Opens a map anybody can use, with a pin at the place. */
export function mapLinkOf({ latitude, longitude }: Coordinates): string {
  const place = buildQuery({ mlat: latitude, mlon: longitude });
  return `https://www.openstreetmap.org/?${place}#map=15/${latitude}/${longitude}`;
}
