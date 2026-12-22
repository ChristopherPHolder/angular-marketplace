import { safeWebsite } from '@marketplace/toolkit/urls';

export interface Company {
  readonly name: string;
  /** The number in a public register. */
  readonly registration?: string;
  readonly website?: string;
}

export function readCompany(value: unknown): Company | undefined {
  const { name, registration, website } = partsOf(
    typeof value === 'string' ? { name: value } : value,
  );
  const known = textIn(name);
  if (!known) return undefined;
  const number = textIn(registration);
  const site = safeWebsite(textIn(website) ?? '');
  return {
    name: known,
    ...(number ? { registration: number } : {}),
    ...(site ? { website: site } : {}),
  };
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
