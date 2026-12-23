/** What a market can choose about this widget. */
export interface AffectedCustomersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AFFECTED_CUSTOMERS_DEFAULTS: AffectedCustomersOptions = {
  title: 'Affected customers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAffectedCustomersOptions(
  options: Partial<AffectedCustomersOptions> = {},
): AffectedCustomersOptions {
  const chosen = { ...AFFECTED_CUSTOMERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
