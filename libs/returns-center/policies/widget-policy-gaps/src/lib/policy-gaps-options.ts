/** What a market can choose about this widget. */
export interface PolicyGapsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const POLICY_GAPS_DEFAULTS: PolicyGapsOptions = {
  title: 'Categories without a policy',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPolicyGapsOptions(
  options: Partial<PolicyGapsOptions> = {},
): PolicyGapsOptions {
  const chosen = { ...POLICY_GAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
