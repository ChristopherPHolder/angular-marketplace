/** What a market can choose about this widget. */
export interface LastReleaseOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAST_RELEASE_DEFAULTS: LastReleaseOptions = {
  title: 'Last releases',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLastReleaseOptions(
  options: Partial<LastReleaseOptions> = {},
): LastReleaseOptions {
  const chosen = { ...LAST_RELEASE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
