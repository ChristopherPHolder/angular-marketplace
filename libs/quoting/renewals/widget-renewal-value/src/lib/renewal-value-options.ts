/** What a market can choose about this widget. */
export interface RenewalValueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RENEWAL_VALUE_DEFAULTS: RenewalValueOptions = {
  title: 'Value by kind of contract',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRenewalValueOptions(
  options: Partial<RenewalValueOptions> = {},
): RenewalValueOptions {
  const chosen = { ...RENEWAL_VALUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
