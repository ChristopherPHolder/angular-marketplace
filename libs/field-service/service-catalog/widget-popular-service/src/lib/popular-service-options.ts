/** What a market can choose about this widget. */
export interface PopularServiceOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const POPULAR_SERVICE_DEFAULTS: PopularServiceOptions = {
  title: 'A service to offer',
  link: 'Open a service to offer',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPopularServiceOptions(
  options: Partial<PopularServiceOptions> = {},
): PopularServiceOptions {
  return { ...POPULAR_SERVICE_DEFAULTS, ...options };
}
