import { buildQuery } from '@marketplace/toolkit/urls';
import { checkPostcode } from '@marketplace/toolkit/validation';

export interface Address {
  readonly street: string;
  /** Such as "2nd floor". */
  readonly extra?: string;
  readonly postcode?: string;
  readonly town: string;
  /** Two letters, such as `AT`. */
  readonly country: string;
}

export function readAddress(value: unknown): Address | undefined {
  const { street, extra, postcode, town, country } = partsOf(value);
  const road = textIn(street);
  const city = textIn(town);
  const code = readCountryCode(country);
  if (!road || !city || !code) return undefined;
  const more = textIn(extra);
  const post = checkPostcode(textIn(postcode) ?? '', code);
  return {
    street: road,
    ...(more ? { extra: more } : {}),
    ...(post.valid && post.value ? { postcode: post.value } : {}),
    town: city,
    country: code,
  };
}

/** Where the postcode comes after the town, as on letters there. */
const POSTCODE_LAST = ['AU', 'CA', 'GB', 'IE', 'IN', 'NZ', 'US'];

/** As on a letter, without the country. */
export function linesOf({
  street,
  extra,
  postcode,
  town,
  country,
}: Address): string[] {
  const place = POSTCODE_LAST.includes(country)
    ? [town, postcode]
    : [postcode, town];
  return [street, extra, place.filter(Boolean).join(' ')].flatMap(
    (line) => line || [],
  );
}

/** Finds it on a map anybody can use. */
export function mapLinkOf(address: Address): string {
  const search = [...linesOf(address), address.country].join(', ');
  return `https://www.openstreetmap.org/search?${buildQuery({ query: search })}`;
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
