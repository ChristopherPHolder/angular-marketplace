/** What a market can choose about this widget. */
export interface LatestPressReleasesOptions {
  readonly heading: string;
  /** How many. */
  readonly count: number;
}

export const LATEST_PRESS_RELEASES_DEFAULTS: LatestPressReleasesOptions = {
  heading: 'What we told the press',
  count: 3,
};

/** Fills the gaps. */
export function readLatestPressReleasesOptions(
  options: Partial<LatestPressReleasesOptions> = {},
): LatestPressReleasesOptions {
  return { ...LATEST_PRESS_RELEASES_DEFAULTS, ...options };
}
