import type { App } from './app';

/** What a new version may do that nobody agreed to yet. */
export function permissionsAdded(
  wanted: readonly string[],
  agreed: readonly string[],
): readonly string[] {
  return wanted.filter((permission) => !agreed.includes(permission));
}

const isAddress = (text: string | undefined) =>
  !!text && /^https:\/\/[^\s/]+\.[^\s]+$/.test(text);

/** Why it can't be like this. While somebody works on it, nearly everything may be missing. */
export function appProblem({
  status,
  permissions,
  privacyAddress,
  website,
  pricing,
  price,
}: App): string | undefined {
  if (website && !isAddress(website))
    return 'The website has to start with https://';
  if (status === 'draft' || status === 'rejected') return undefined;
  if (permissions.length && !isAddress(privacyAddress))
    return 'An app that reads data needs a privacy notice';
  if (pricing !== 'free' && !price?.amount) return 'Say what it costs';
  return undefined;
}
