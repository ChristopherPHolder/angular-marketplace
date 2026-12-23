/** What a market can choose about this widget. */
export interface NextReleaseOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_RELEASE_DEFAULTS: NextReleaseOptions = {
  title: 'Next rule release',
  link: 'Open the release',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextReleaseOptions(
  options: Partial<NextReleaseOptions> = {},
): NextReleaseOptions {
  return { ...NEXT_RELEASE_DEFAULTS, ...options };
}
