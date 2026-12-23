import { GOOD_RATING } from '@marketplace/selling/reputation/util';

/** What a market can choose about this widget. */
export interface ReputationScoreOptions {
  readonly title: string;
  /** The average a seller should reach. */
  readonly goal: number;
  /** Whether it says how many reviews wait for an answer. */
  readonly showsWaiting: boolean;
}

export const REPUTATION_SCORE_DEFAULTS: ReputationScoreOptions = {
  title: 'Your reputation',
  goal: GOOD_RATING,
  showsWaiting: true,
};

/** Fills the gaps. */
export function readReputationScoreOptions(
  options: Partial<ReputationScoreOptions> = {},
): ReputationScoreOptions {
  return { ...REPUTATION_SCORE_DEFAULTS, ...options };
}
