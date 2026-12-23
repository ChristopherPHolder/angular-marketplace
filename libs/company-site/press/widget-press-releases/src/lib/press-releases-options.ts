/** What a market can choose about this widget. */
export interface PressReleasesOptions {
  readonly heading: string;
  /** How many at once. More come with a button. */
  readonly count: number;
}

export const PRESS_RELEASES_DEFAULTS: PressReleasesOptions = {
  heading: 'News',
  count: 10,
};

/** Fills the gaps. */
export function readPressReleasesOptions(
  options: Partial<PressReleasesOptions> = {},
): PressReleasesOptions {
  return { ...PRESS_RELEASES_DEFAULTS, ...options };
}
