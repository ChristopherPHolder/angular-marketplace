/** What a market can choose about this widget. */
export interface NewCustomersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_CUSTOMERS_DEFAULTS: NewCustomersOptions = {
  title: 'New customers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewCustomersOptions(
  options: Partial<NewCustomersOptions> = {},
): NewCustomersOptions {
  const chosen = { ...NEW_CUSTOMERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
