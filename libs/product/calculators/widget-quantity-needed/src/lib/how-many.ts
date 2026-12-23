import { Answers } from '@marketplace/product/calculators/util';

export interface HowMany {
  /** What there is to cover, fill or feed, before anything is added. */
  readonly needed: number;
  /** Whole ones, as nobody sells half of one. */
  readonly count: number;
  /** What remains in the last one, after what was planned as spare. */
  readonly left: number;
}

/** Computers find 12.000000000000002 packs where 12 are enough. */
const TINY = 1e-9;

/** How many of something are enough for what somebody has in mind. */
export function howMany(
  answers: Answers,
  {
    multiplies,
    subtracts,
    spare,
  }: {
    readonly multiplies: readonly string[];
    readonly subtracts: string;
    readonly spare: string;
  },
  enoughFor: number,
): HowMany {
  const product = multiplies.reduce(
    (all, name) => all * (answers[name] ?? 1),
    1,
  );
  const needed = Math.max(0, product - (answers[subtracts] ?? 0));
  const withSpare = needed * (1 + (answers[spare] ?? 0) / 100);
  const count = Math.max(0, Math.ceil(withSpare / enoughFor - TINY));
  return { needed, count, left: Math.max(0, count * enoughFor - withSpare) };
}
