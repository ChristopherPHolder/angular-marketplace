/** What a market can choose about this widget. */
export interface CustomerContributionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CUSTOMER_CONTRIBUTIONS_DEFAULTS: CustomerContributionsOptions = {
  title: 'Customer contributions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCustomerContributionsOptions(
  options: Partial<CustomerContributionsOptions> = {},
): CustomerContributionsOptions {
  const chosen = { ...CUSTOMER_CONTRIBUTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
