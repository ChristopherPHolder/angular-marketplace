/** What a market can choose about this widget. */
export interface EarnedSoFarOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EARNED_SO_FAR_DEFAULTS: EarnedSoFarOptions = {
  title: 'Commission paid out',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readEarnedSoFarOptions(
  options: Partial<EarnedSoFarOptions> = {},
): EarnedSoFarOptions {
  return { ...EARNED_SO_FAR_DEFAULTS, ...options };
}
