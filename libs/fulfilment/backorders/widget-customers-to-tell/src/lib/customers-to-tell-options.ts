/** What a market can choose about this widget. */
export interface CustomersToTellOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CUSTOMERS_TO_TELL_DEFAULTS: CustomersToTellOptions = {
  title: 'Customers to tell',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCustomersToTellOptions(
  options: Partial<CustomersToTellOptions> = {},
): CustomersToTellOptions {
  const chosen = { ...CUSTOMERS_TO_TELL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
