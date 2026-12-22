/** What everybody gets of an amount, and what is left for whoever comes last. */
export interface SharedOut {
  /** In the order of the percentages. */
  readonly amounts: readonly number[];
  readonly rest: number;
}

/**
 * Shares an amount out to the cent. Every part is rounded, and the rest is what
 * is really left, so all of it adds up to the amount.
 *
 * @param percents above 100 in total, the later ones get less
 */
export function shareOut(
  amount: number,
  percents: readonly number[],
): SharedOut {
  let left = toCents(amount);
  const amounts = percents.map((percent) => {
    const part = Math.min(
      left,
      Math.max(0, Math.round((toCents(amount) * percent) / 100)),
    );
    left -= part;
    return part / 100;
  });
  return { amounts, rest: left / 100 };
}

const toCents = (amount: number) => Math.round(amount * 100);
