/** What a market can choose about this widget. */
export interface WatchCoverageOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WATCH_COVERAGE_DEFAULTS: WatchCoverageOptions = {
  title: 'Watched offers live',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWatchCoverageOptions(
  options: Partial<WatchCoverageOptions> = {},
): WatchCoverageOptions {
  return { ...WATCH_COVERAGE_DEFAULTS, ...options };
}
