import { YearlyAmount, addUp } from '@marketplace/product/calculators/util';

export interface OverTheYears {
  /** What it loses in value in each year. */
  readonly losses: readonly number[];
  /** What somebody still gets for it at the end. */
  readonly worth: number;
  /** Everything together: what it lost, and what it took to run. */
  readonly total: number;
}

/** What something costs whoever buys it, uses it and sells it again. */
export function overTheYears({
  price,
  yearly,
  years,
  losesEachYear,
}: {
  readonly price: number;
  readonly yearly: readonly YearlyAmount[];
  readonly years: number;
  readonly losesEachYear: number;
}): OverTheYears {
  const keeps = 1 - losesEachYear / 100;
  const losses = Array.from(
    { length: years },
    (_, year) => price * keeps ** year * (1 - keeps),
  );
  const worth = price * keeps ** years;
  return { losses, worth, total: price - worth + addUp(yearly) * years };
}
