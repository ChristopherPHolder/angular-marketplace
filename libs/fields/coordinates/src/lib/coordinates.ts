import { Coordinates } from '@marketplace/toolkit/geometry';
import { buildQuery } from '@marketplace/toolkit/urls';

/** In degrees, south and west are negative. */
export function readCoordinates(value: unknown): Coordinates | undefined {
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
    return readCoordinates({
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
  return readCoordinates({ latitude: angle('NS'), longitude: angle('EW') });
}

/** Opens a map anybody can use, with a pin at the place. */
export function mapLinkOf({ latitude, longitude }: Coordinates): string {
  const place = buildQuery({ mlat: latitude, mlon: longitude });
  return `https://www.openstreetmap.org/?${place}#map=15/${latitude}/${longitude}`;
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}
