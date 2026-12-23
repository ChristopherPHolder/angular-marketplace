import type {
  LoyaltyLevel,
  LoyaltyProgram,
} from '@marketplace/core/configuration/util';

/** Where somebody stands, and how far it is to the next level. */
export interface Membership {
  readonly level: LoyaltyLevel;
  readonly next?: LoyaltyLevel;
  /** Points of the last twelve months. Using points doesn't lower a level. */
  readonly earned: number;
  /** Until the next level. */
  readonly missing: number;
  /** Between this level and the next, from 0 to 1. */
  readonly progress: number;
}

export function membershipOf(
  earned: number,
  { levels }: Pick<LoyaltyProgram, 'levels'>,
): Membership {
  const index = Math.max(
    levels.findLastIndex(({ from }) => earned >= from),
    0,
  );
  const [level, next] = [levels[index], levels[index + 1]];
  if (!next) return { level, earned, missing: 0, progress: 1 };
  return {
    level,
    next,
    earned,
    missing: next.from - earned,
    progress: (earned - level.from) / (next.from - level.from),
  };
}

/** Whole points, never rounded up. */
export function pointsFor(
  amount: number,
  { factor = 1 }: LoyaltyLevel,
  { pointsPerUnit }: Pick<LoyaltyProgram, 'pointsPerUnit'>,
): number {
  return Math.floor(amount * pointsPerUnit * factor);
}
