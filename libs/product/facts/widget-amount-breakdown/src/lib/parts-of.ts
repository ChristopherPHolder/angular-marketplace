export interface Part {
  readonly name: string;
  /** In percent of everything. */
  readonly share: number;
  /** What a seller wrote as an amount and not as a share. */
  readonly value?: number;
  /** The small ones, when this stands for several. */
  readonly parts?: readonly Part[];
}

/** Amounts become shares of their sum. */
export function sharesOf(
  amounts: readonly { readonly name: string; readonly value: number }[],
): readonly Part[] {
  const sum = amounts.reduce((total, { value }) => total + value, 0);
  if (sum <= 0) return [];
  return amounts.map(({ name, value }) => ({
    name,
    value,
    share: (value / sum) * 100,
  }));
}

/**
 * The largest first, with the small ones together at the end. One alone keeps
 * its name. What nobody named is a part too.
 */
export function arrange(
  parts: readonly Part[],
  smallBelow: number,
): readonly Part[] {
  const sorted = parts
    .filter(({ share }) => share > 0)
    .sort((a, b) => b.share - a.share);
  const small = sorted.filter(({ share }) => share < smallBelow);
  const shown =
    small.length < 2
      ? sorted
      : [
          ...sorted.filter(({ share }) => share >= smallBelow),
          {
            name: 'Others',
            share: small.reduce((sum, { share }) => sum + share, 0),
            parts: small,
          },
        ];
  const rest = 100 - sorted.reduce((sum, { share }) => sum + share, 0);
  return rest >= 0.5 && sorted.length
    ? [...shown, { name: 'Not named', share: rest }]
    : shown;
}
