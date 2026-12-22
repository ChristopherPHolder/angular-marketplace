export interface PhoneCountry {
  /** Two letters, such as `AT`. */
  readonly code: string;
  readonly name: string;
  /** Without a plus, such as `43`. */
  readonly dialCode: string;
  /** What people dial first only inside the country. `0` unless told otherwise. */
  readonly trunkPrefix?: string;
}

/**
 * The country a number belongs to. Some share a dial code, such as the USA and Canada:
 * then `preferred` decides, if it fits at all.
 */
export function findCountry(
  number: string,
  countries: readonly PhoneCountry[],
  preferred?: string,
): PhoneCountry | undefined {
  const matching = countries
    .filter(({ dialCode }) => number.startsWith(`+${dialCode}`))
    .sort((a, b) => b.dialCode.length - a.dialCode.length);
  return matching.find(({ code }) => code === preferred) ?? matching[0];
}

/** `0664 123` in Austria is `+43664123`. */
export function toInternational(text: string, country: PhoneCountry): string {
  const { dialCode, trunkPrefix = '0' } = country;
  const digits = text.replace(/\D/g, '');
  const national =
    trunkPrefix && digits.startsWith(trunkPrefix)
      ? digits.slice(trunkPrefix.length)
      : digits;
  return national && `+${dialCode}${national}`;
}

/** `+43664123456` in Austria is `664 123 456`. */
export function toNational(number: string, country: PhoneCountry): string {
  return number
    .slice(country.dialCode.length + 1)
    .replace(/(\d{3})(?=\d{2})/g, '$1 ');
}

/** `+43…` and `0043…` say which country they mean. */
export function readInternational(text: string): string | undefined {
  const compact = text.replace(/[^\d+]/g, '');
  const digits = /^(?:\+|00)(\d*)$/.exec(compact)?.[1];
  return digits === undefined ? undefined : `+${digits}`;
}
