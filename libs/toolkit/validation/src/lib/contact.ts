import { Checked, accept, refuse } from './checked';

export type EmailProblem =
  | 'empty'
  | 'no-at-sign'
  | 'no-domain'
  | 'not-allowed-character'
  | 'too-long';

/**
 * Only finds typing mistakes. Whether an address works shows when somebody
 * opens the message sent there, so this lets anything unusual pass.
 */
export function checkEmail(text: string): Checked<EmailProblem> {
  const email = text.trim();
  if (!email) return refuse('empty');
  if (email.length > 254) return refuse('too-long');
  const at = email.lastIndexOf('@');
  if (at < 1) return refuse('no-at-sign');
  const name = email.slice(0, at);
  const domain = email.slice(at + 1).toLowerCase();
  if (/[\s,;<>()@]/.test(name) || /[^\p{L}\p{M}\d.-]/u.test(domain)) {
    return refuse('not-allowed-character');
  }
  if (!/^[^.-][^.]*(\.[^.]+)*\.[^.\d]{2,}$/.test(domain)) {
    return refuse('no-domain');
  }
  return accept(`${name}@${domain}`);
}

export type PhoneProblem =
  | 'empty'
  | 'not-allowed-character'
  | 'too-short'
  | 'too-long';

/**
 * Gives the international form, such as `+436601234567`.
 *
 * @param callingCode Of the market's country, such as `43`, for numbers that start with 0
 */
export function checkPhone(
  text: string,
  callingCode: string,
): Checked<PhoneProblem> {
  // "+43 (0) 660" is common: the zero is only for calls within the country.
  const compact = text.replace(/\(0\)/, '').replace(/[\s()./-]/g, '');
  if (!compact) return refuse('empty');
  if (!/^\+?\d+$/.test(compact)) return refuse('not-allowed-character');
  const digits = compact.startsWith('+')
    ? compact.slice(1)
    : compact.startsWith('00')
      ? compact.slice(2)
      : callingCode + compact.replace(/^0/, '');
  if (digits.length < 8) return refuse('too-short');
  if (digits.length > 15) return refuse('too-long');
  return accept(`+${digits}`);
}
