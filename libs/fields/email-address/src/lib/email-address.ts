import { checkEmail } from '@marketplace/toolkit/validation';

export function readEmailAddress(value: unknown): string | undefined {
  const checked = checkEmail(textIn(value) ?? '');
  return checked.valid ? checked.value : undefined;
}

/** Where most people have their address. */
const COMMON = [
  'gmail.com',
  'outlook.com',
  'hotmail.com',
  'yahoo.com',
  'icloud.com',
  'gmx.net',
  'web.de',
];

/** What somebody probably meant by "gmial.com". A valid address can still be a wrong one. */
export function likelyAddress(address: string): string | undefined {
  const [name, domain] = address.split('@');
  if (!domain || COMMON.includes(domain)) return undefined;
  const meant = COMMON.find((common) => isOneSlipAway(domain, common));
  return meant && `${name}@${meant}`;
}

/** One letter too many, too few or wrong, or two that changed places. */
function isOneSlipAway(typed: string, meant: string): boolean {
  let start = 0;
  while (start < typed.length && typed[start] === meant[start]) start++;
  const [one, other] = [typed.slice(start), meant.slice(start)];
  return (
    one.slice(1) === other ||
    one === other.slice(1) ||
    one.slice(1) === other.slice(1) ||
    (one[0] === other[1] &&
      one[1] === other[0] &&
      one.slice(2) === other.slice(2))
  );
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
