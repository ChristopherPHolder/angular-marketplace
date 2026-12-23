/** What a market can choose about this widget. */
export interface CustomersAtRiskOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CUSTOMERS_AT_RISK_DEFAULTS: CustomersAtRiskOptions = {
  title: 'Customers at risk',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCustomersAtRiskOptions(
  options: Partial<CustomersAtRiskOptions> = {},
): CustomersAtRiskOptions {
  const chosen = { ...CUSTOMERS_AT_RISK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
