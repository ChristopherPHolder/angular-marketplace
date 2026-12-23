import {
  Amount,
  Line,
  Lines,
  amountIn,
  toNumber,
} from '@marketplace/product/basics/util';

/** One thing of a recipe, a mixture or a list, and how much of it. */
export interface Part {
  readonly name: string;
  /** Missing for “a pinch”, which stays one. */
  readonly amount?: Amount;
  /** What the seller wrote. */
  readonly written: string;
}

/** Leaves out lines without a name. */
export function partsIn(
  { columns, lines }: Lines,
  named: { readonly name: string; readonly amount: string },
): readonly Part[] {
  const name = columns.find((one) => one.name === named.name) ?? columns.at(0);
  const amount =
    columns.find((one) => one.name === named.amount) ??
    columns.find((one) => one !== name);
  if (!name || !amount) return [];
  const read = (line: Line): Amount | undefined => {
    const written = line[amount.name];
    if (amount.type !== 'number') return amountIn(written, amount);
    const value = toNumber(written);
    return value === undefined ? undefined : { value, unit: amount.unit };
  };
  return lines.flatMap((line) =>
    line[name.name]
      ? [
          {
            name: line[name.name],
            amount: read(line),
            written: line[amount.name],
          },
        ]
      : [],
  );
}

/**
 * For how many it is enough when somebody has only so much of one thing. In whole
 * steps, and never more than they have.
 */
export function enoughFor(
  has: number,
  needed: number,
  { count, step }: { readonly count: number; readonly step: number },
): number {
  // What computers add to 0.1 + 0.2 must not cost anybody a portion.
  const steps = Math.floor((has / needed) * (count / step) + 1e-9);
  return Number((steps * step).toPrecision(12));
}
