/** What a market can choose about this widget. */
export interface ServiceOutagesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SERVICE_OUTAGES_DEFAULTS: ServiceOutagesOptions = {
  title: 'Outages',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readServiceOutagesOptions(
  options: Partial<ServiceOutagesOptions> = {},
): ServiceOutagesOptions {
  const chosen = { ...SERVICE_OUTAGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
