export interface Brand {
  readonly name: string;
  /** The address of a picture. */
  readonly logo?: string;
}

/** Usually just the name, so people can filter by it. */
export function readBrand(value: unknown): Brand | undefined {
  const { name, logo } = partsOf(
    typeof value === 'string' ? { name: value } : value,
  );
  const known = textIn(name);
  const picture = textIn(logo);
  return known && picture
    ? { name: known, logo: picture }
    : known
      ? { name: known }
      : undefined;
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
