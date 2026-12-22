import { Checked, accept, refuse } from './checked';

export type IbanProblem =
  | 'empty'
  | 'not-an-iban'
  | 'unknown-country'
  | 'wrong-length'
  | 'typing-mistake';

/** How long an IBAN is, by country. Countries not listed are refused. */
const LENGTHS: Readonly<Record<string, number>> = Object.fromEntries(
  (
    'AD24 AT20 BE16 BG22 CH21 CY28 CZ24 DE22 DK18 EE20 ES24 FI18 FR27 GB22 ' +
    'GI23 GR27 HR21 HU28 IE22 IS26 IT27 LI21 LT20 LU20 LV21 MC27 MT31 NL18 ' +
    'NO15 PL28 PT25 RO24 SE24 SI19 SK24 SM27 TR26 VA22'
  )
    .split(' ')
    .map((entry) => [entry.slice(0, 2), Number(entry.slice(2))]),
);

/** Gives it without spaces. The two check digits find nearly every typing mistake. */
export function checkIban(text: string): Checked<IbanProblem> {
  const iban = text.replace(/\s/g, '').toUpperCase();
  if (!iban) return refuse('empty');
  if (!/^[A-Z]{2}\d{2}[A-Z\d]+$/.test(iban)) return refuse('not-an-iban');
  const length = LENGTHS[iban.slice(0, 2)];
  if (!length) return refuse('unknown-country');
  if (iban.length !== length) return refuse('wrong-length');
  return remainderOf(iban) === 1 ? accept(iban) : refuse('typing-mistake');
}

/** In groups of four, as banks print it. */
export function formatIban(iban: string): string {
  return iban.replace(/\s/g, '').replace(/(.{4})(?=.)/g, '$1 ');
}

/** ISO 7064 MOD 97-10, digit by digit because the number is too large. */
function remainderOf(iban: string): number {
  const digits = (iban.slice(4) + iban.slice(0, 4)).replace(
    /[A-Z]/g,
    (letter) => String(letter.charCodeAt(0) - 55),
  );
  return Array.from(digits, Number).reduce(
    (remainder, digit) => (remainder * 10 + digit) % 97,
    0,
  );
}
