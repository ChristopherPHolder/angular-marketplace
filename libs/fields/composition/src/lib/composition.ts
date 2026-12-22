/** One of the things something is made of, such as a fabric or a grape. */
export interface Share {
  readonly name: string;
  /** In percent of the whole. */
  readonly share: number;
}

/** The largest share first, as on the label in a shirt. */
export function readComposition(value: unknown): readonly Share[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const parts = value.flatMap((one): Share[] => {
    const { name, share } = partsOf(one);
    const known = textIn(name);
    const part = finite(share);
    return known && part !== undefined && part > 0 && part <= 100
      ? [{ name: known, share: part }]
      : [];
  });
  return parts.length
    ? parts.sort((one, other) => other.share - one.share)
    : undefined;
}

/** Without the noise of adding up 33.3 three times. */
export function sumOf(parts: readonly Share[]): number {
  const sum = parts.reduce((all, { share }) => all + share, 0);
  return Math.round(sum * 10) / 10;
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

function finite(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined;
}
