import { PhoneCountry } from '@marketplace/design-system/phone-input';
import { checkPhone } from '@marketplace/toolkit/validation';

/** The countries sellers can choose from, by what people dial for them. */
const DIAL_CODES: Readonly<Record<string, string>> = {
  AT: '43',
  DE: '49',
  CH: '41',
  LI: '423',
  IT: '39',
  FR: '33',
  ES: '34',
  PT: '351',
  NL: '31',
  BE: '32',
  LU: '352',
  GB: '44',
  IE: '353',
  DK: '45',
  SE: '46',
  NO: '47',
  FI: '358',
  PL: '48',
  CZ: '420',
  SK: '421',
  HU: '36',
  SI: '386',
  HR: '385',
  RO: '40',
  BG: '359',
  GR: '30',
  TR: '90',
  US: '1',
  CA: '1',
  AU: '61',
  NZ: '64',
  IN: '91',
  JP: '81',
};
/** Where people don't dial a zero first inside the country, or where it stays. */
const NO_ZERO = [
  'IT',
  'ES',
  'PT',
  'LU',
  'DK',
  'NO',
  'PL',
  'CZ',
  'GR',
  'US',
  'CA',
];

/** Only with its country: `+43 660 1234567`. Which country 0660 is in, nobody knows. */
export function readPhoneNumber(value: unknown): string | undefined {
  const text = textIn(value);
  if (!text || !/^(\+|00)/.test(text)) return undefined;
  const checked = checkPhone(text, '');
  return checked.valid ? checked.value : undefined;
}

/** In groups people can read out: `+43 660 123 4567`. */
export function groupPhone(number: string): string {
  const digits = number.slice(1);
  const dialCode =
    Object.values(DIAL_CODES)
      .filter((code) => digits.startsWith(code))
      .sort((one, other) => other.length - one.length)[0] ?? digits.slice(0, 2);
  const groups = digits
    .slice(dialCode.length)
    .replace(/(\d{3})(?=\d{3})/g, '$1 ');
  return `+${dialCode} ${groups}`;
}

/** @param codes the countries of the market, with the most likely one first */
export function phoneCountries(
  language: string,
  codes: readonly string[] = Object.keys(DIAL_CODES),
): PhoneCountry[] {
  const names = new Intl.DisplayNames(language, { type: 'region' });
  return codes
    .filter((code) => code in DIAL_CODES)
    .map((code) => ({
      code,
      name: names.of(code) ?? code,
      dialCode: DIAL_CODES[code],
      ...(NO_ZERO.includes(code) ? { trunkPrefix: '' } : {}),
    }));
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
