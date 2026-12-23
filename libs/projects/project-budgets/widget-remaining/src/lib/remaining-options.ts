/** What a market can choose about this widget. */
export interface RemainingOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const REMAINING_DEFAULTS: RemainingOptions = {
  title: 'Budgets closed',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRemainingOptions(
  options: Partial<RemainingOptions> = {},
): RemainingOptions {
  return { ...REMAINING_DEFAULTS, ...options };
}
