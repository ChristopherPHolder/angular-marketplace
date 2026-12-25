import { buildQuery } from '@marketplace/toolkit/urls';
import { checkPostcode } from '@marketplace/toolkit/validation';
import { partsOf, readCountryCode, textIn } from '@marketplace/fields/shared';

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
