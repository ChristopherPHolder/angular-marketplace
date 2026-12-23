/** What a market can choose about this widget. */
export interface PopularOptionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const POPULAR_OPTIONS_DEFAULTS: PopularOptionsOptions = {
  title: 'Popular components',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPopularOptionsOptions(
  options: Partial<PopularOptionsOptions> = {},
): PopularOptionsOptions {
  const chosen = { ...POPULAR_OPTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
