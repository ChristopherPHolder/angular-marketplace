/** What a market can choose about this widget. */
export interface PolicyExceptionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const POLICY_EXCEPTIONS_DEFAULTS: PolicyExceptionsOptions = {
  title: 'Policy exceptions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPolicyExceptionsOptions(
  options: Partial<PolicyExceptionsOptions> = {},
): PolicyExceptionsOptions {
  const chosen = { ...POLICY_EXCEPTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
