/** What a market can choose about this widget. */
export interface CustomerSummaryOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CUSTOMER_SUMMARY_DEFAULTS: CustomerSummaryOptions = {
  title: 'Orders at a glance',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCustomerSummaryOptions(
  options: Partial<CustomerSummaryOptions> = {},
): CustomerSummaryOptions {
  return { ...CUSTOMER_SUMMARY_DEFAULTS, ...options };
}
