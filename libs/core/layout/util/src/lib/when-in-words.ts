import { Condition } from '@marketplace/core/configuration/util';

/**
 * What a condition says, in a few words each, for the lists of the studio. In
 * English, so whoever shows them translates them.
 */
export function whenInWords(when: Condition = {}): readonly string[] {
  const { signedIn, company, permission, audiences, listingTypes } = when;
  const words = [
    signedIn === false && 'Visitors only',
    signedIn && company === undefined && 'Signed-in people only',
    company && 'Companies only',
    company === false && 'Not for companies',
    audiences?.length && 'Some groups of people',
    listingTypes?.length && 'Some kinds of listing',
    permission && 'With a permission',
    when.experiment && 'Part of a test',
    (when.from || when.until) && 'For a while',
  ];
  return words.filter(
    (one): one is string => typeof one === 'string' && one !== '',
  );
}

/** Why nobody will see something, however right each part of its condition is. */
export function whyNobody(
  { signedIn, company, permission, audiences, from, until }: Condition = {},
  now: number,
): string | undefined {
  if (signedIn === false && (company || permission || audiences?.length)) {
    return 'Nobody sees this: a visitor is in no group and in no company.';
  }
  if (from && until && Date.parse(until) <= Date.parse(from)) {
    return 'Nobody sees this: it ends before it starts.';
  }
  return until && Date.parse(until) <= now
    ? 'Nobody sees this any more: its time is over.'
    : undefined;
}
