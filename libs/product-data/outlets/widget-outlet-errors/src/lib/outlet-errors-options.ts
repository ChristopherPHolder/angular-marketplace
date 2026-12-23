/** What a market can choose about this widget. */
export interface OutletErrorsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OUTLET_ERRORS_DEFAULTS: OutletErrorsOptions = {
  title: 'Outlets with errors',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOutletErrorsOptions(
  options: Partial<OutletErrorsOptions> = {},
): OutletErrorsOptions {
  const chosen = { ...OUTLET_ERRORS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
