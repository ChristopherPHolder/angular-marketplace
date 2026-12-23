import { AttributeValues, wordsIn } from '@marketplace/core/catalog/util';
import { Line, Lines, toNumber } from '@marketplace/product/basics/util';

export interface Range {
  readonly from: string;
  readonly to: string;
  readonly fact: string;
}

/** Whether it fits. When a fact is missing to say so, which ones. */
export type Fit =
  | { readonly is: 'yes'; readonly line: Line }
  | { readonly is: 'no' }
  | { readonly is: 'unsure'; readonly missing: readonly string[] };

/**
 * Compares what somebody owns with every line of what something fits. Columns
 * go by the name of the fact they are about. An empty cell means any of them,
 * and a cell can name several: `Trail, Trail Plus`.
 */
export function findFit(
  { columns, lines }: Lines,
  says: AttributeValues,
  facts: readonly string[],
  ranges: readonly Range[],
): Fit {
  const known = columns.filter(({ name }) => facts.includes(name));
  const near = lines.map((line) => {
    const checks = [
      ...known.map(({ name }) => ({
        fact: name,
        fits: isAmong(line[name], wordsIn(says[name])),
      })),
      ...ranges.map(({ from, to, fact }) => ({
        fact,
        fits: isBetween(line[from], line[to], wordsIn(says[fact])[0]),
      })),
    ];
    return { line, checks };
  });
  const possible = near.filter(({ checks }) =>
    checks.every(({ fits }) => fits !== false),
  );
  const sure = possible.find(({ checks }) => checks.every(({ fits }) => fits));
  if (sure) return { is: 'yes', line: sure.line };
  const missing = possible.flatMap(({ checks }) =>
    checks.filter(({ fits }) => fits === undefined).map(({ fact }) => fact),
  );
  return missing.length
    ? { is: 'unsure', missing: [...new Set(missing)] }
    : { is: 'no' };
}

/** Nothing when they never said it. */
function isAmong(cell: string, said: readonly string[]): boolean | undefined {
  if (!cell) return true;
  if (!said.length) return undefined;
  const words = cell.split(',').map(plain);
  return said.some((word) => words.includes(plain(word)));
}

function isBetween(
  from: string | undefined,
  to: string | undefined,
  said: string | undefined,
): boolean | undefined {
  if (!from && !to) return true;
  const value = toNumber(said);
  if (value === undefined) return undefined;
  return (
    value >= (toNumber(from) ?? -Infinity) &&
    value <= (toNumber(to) ?? Infinity)
  );
}

const plain = (word: string) => word.trim().toLowerCase();
