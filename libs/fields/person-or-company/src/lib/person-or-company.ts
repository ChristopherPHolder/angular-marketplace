import { safeWebsite } from '@marketplace/toolkit/urls';

/** Somebody who made, wrote or sells it. A name is all there has to be. */
export interface PersonOrCompany {
  readonly name: string;
  /** What a person does, such as "Author". */
  readonly role?: string;
  /** The address of a picture of a person. */
  readonly photo?: string;
  /** The number of a company in a public register. */
  readonly registration?: string;
  readonly website?: string;
  /** The address of a picture with the name in it. */
  readonly logo?: string;
}

/** What the market asks for: sellers fill in what there is to say about one of these. */
export const WHO = ['person', 'company', 'brand'] as const;
export type Who = (typeof WHO)[number];

/** @param settings what the market wrote down for the attribute */
export function whoIsIt(settings: unknown): Who {
  const { who } = partsOf(settings);
  return WHO.find((one) => one === who) ?? 'person';
}

export function readPersonOrCompany(
  value: unknown,
): PersonOrCompany | undefined {
  const parts = partsOf(typeof value === 'string' ? { name: value } : value);
  const name = textIn(parts['name']);
  if (!name) return undefined;
  const known = {
    role: textIn(parts['role']),
    photo: textIn(parts['photo']),
    registration: textIn(parts['registration']),
    website: safeWebsite(textIn(parts['website']) ?? ''),
    logo: textIn(parts['logo']),
  };
  return {
    name,
    ...Object.fromEntries(Object.entries(known).filter(([, text]) => text)),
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
