/** What a market can choose about this widget. */
export interface BreakageOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BREAKAGE_DEFAULTS: BreakageOptions = {
  title: 'Credit booked',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBreakageOptions(
  options: Partial<BreakageOptions> = {},
): BreakageOptions {
  return { ...BREAKAGE_DEFAULTS, ...options };
}
