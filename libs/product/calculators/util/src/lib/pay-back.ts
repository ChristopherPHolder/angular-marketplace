export interface PayBack {
  /** What is left after each year, from the day somebody buys it (0) on. */
  readonly balance: readonly number[];
  /** After how many years it earned what it cost. Missing when it never does. */
  readonly after?: number;
}

/**
 * When something has earned what it cost.
 *
 * @param lessEachYear percent it earns less than the year before
 */
export function payBack({
  once,
  yearly,
  years,
  lessEachYear = 0,
}: {
  readonly once: number;
  readonly yearly: number;
  readonly years: number;
  readonly lessEachYear?: number;
}): PayBack {
  const balance = [-once];
  let after: number | undefined = once <= 0 ? 0 : undefined;
  for (let year = 1; year <= years; year++) {
    const before = balance[year - 1];
    const earned = yearly * (1 - lessEachYear / 100) ** (year - 1);
    balance.push(before + earned);
    if (after === undefined && before + earned >= 0) {
      after = year - 1 + -before / earned;
    }
  }
  return after === undefined ? { balance } : { balance, after };
}
