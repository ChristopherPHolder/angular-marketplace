/** What a market can choose about this widget. */
export interface TopDestinationsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_DESTINATIONS_DEFAULTS: TopDestinationsOptions = {
  title: 'Top destinations',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readTopDestinationsOptions(
  options: Partial<TopDestinationsOptions> = {},
): TopDestinationsOptions {
  return { ...TOP_DESTINATIONS_DEFAULTS, ...options };
}
