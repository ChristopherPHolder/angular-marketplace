import { Coordinates } from '@marketplace/toolkit/geometry';
import { buildQuery } from '@marketplace/toolkit/urls';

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

/** ISO 3166. Their names come from the browser, in every language. */
const COUNTRIES: readonly string[] =
  'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS YE ZA ZM ZW'.split(
    ' ',
  );

export function readCountryCode(value: unknown): string | undefined {
  const code = textIn(value)?.toUpperCase();
  return code && COUNTRIES.includes(code) ? code : undefined;
}

export function nameOfCountry(code: string, language: string): string {
  return new Intl.DisplayNames(language, { type: 'region' }).of(code) ?? code;
}

/** Sorted by name, which is different in every language. */
export function countryOptions(
  language: string,
  codes: readonly string[] = COUNTRIES,
): { value: string; label: string }[] {
  return codes
    .filter((code) => COUNTRIES.includes(code))
    .map((code) => ({ value: code, label: nameOfCountry(code, language) }))
    .sort((one, other) => one.label.localeCompare(other.label, language));
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}

function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}
