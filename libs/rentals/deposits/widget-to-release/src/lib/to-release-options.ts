/** What a market can choose about this widget. */
export interface ToReleaseOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TO_RELEASE_DEFAULTS: ToReleaseOptions = {
  title: 'Deposits to release',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readToReleaseOptions(
  options: Partial<ToReleaseOptions> = {},
): ToReleaseOptions {
  const chosen = { ...TO_RELEASE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
