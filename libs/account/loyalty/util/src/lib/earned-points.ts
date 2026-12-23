import type { PointsEntry } from './ledger';
import type { LoyaltyProgram } from '@marketplace/core/configuration/util';
import { membershipOf, pointsFor } from './membership';

const YEAR = 365 * 86_400_000;

/** As much of an order as points need. */
export interface CountedOrder {
  readonly id: string;
  readonly number: string;
  readonly placedAt: string;
  readonly subtotal: { readonly amount: number };
}

export interface EarnedPoints {
  readonly entries: readonly PointsEntry[];
  /** In the last twelve months, which decides the level. */
  readonly lastYear: number;
}

/**
 * Points for what somebody bought. Each order counts with the level they had
 * by then, so going up never changes what was before.
 */
export function earnedPoints(
  orders: readonly CountedOrder[],
  rules: LoyaltyProgram,
  now: Date,
): EarnedPoints {
  const entries: PointsEntry[] = [];
  const yearBefore = (moment: number) =>
    entries
      .filter(({ at }) => Date.parse(at) > moment - YEAR)
      .reduce((sum, { points }) => sum + points, 0);
  for (const order of [...orders].sort((one, other) =>
    one.placedAt < other.placedAt ? -1 : 1,
  )) {
    const earned = yearBefore(Date.parse(order.placedAt));
    const { level } = membershipOf(earned, rules);
    entries.push({
      id: order.id,
      at: order.placedAt,
      points: pointsFor(order.subtotal.amount, level, rules),
      what: order.number,
      kind: 'order',
    });
  }
  return { entries, lastYear: yearBefore(now.getTime()) };
}
