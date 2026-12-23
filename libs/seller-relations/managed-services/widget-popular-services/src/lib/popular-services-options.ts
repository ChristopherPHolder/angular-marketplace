/** What a market can choose about this widget. */
export interface PopularServicesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const POPULAR_SERVICES_DEFAULTS: PopularServicesOptions = {
  title: 'Popular services',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPopularServicesOptions(
  options: Partial<PopularServicesOptions> = {},
): PopularServicesOptions {
  const chosen = { ...POPULAR_SERVICES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
