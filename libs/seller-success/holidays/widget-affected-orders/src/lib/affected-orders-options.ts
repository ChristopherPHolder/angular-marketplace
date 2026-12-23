/** What a market can choose about this widget. */
export interface AffectedOrdersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AFFECTED_ORDERS_DEFAULTS: AffectedOrdersOptions = {
  title: 'Paused listings',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAffectedOrdersOptions(
  options: Partial<AffectedOrdersOptions> = {},
): AffectedOrdersOptions {
  const chosen = { ...AFFECTED_ORDERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
